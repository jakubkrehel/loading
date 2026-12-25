import { gzipSync, inflateSync } from "node:zlib";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import * as masks from "../artwork/masks";
import { SPINNERS } from "../src";
import type { PixelMask } from "../src/pixels";

test("keeps a full catalog render under 50 KiB gzipped", () => {
  const html = renderToStaticMarkup(
    Object.entries(SPINNERS).map(([name, Spinner]) => (
      <Spinner key={name} size={24} />
    ))
  );

  expect(gzipSync(html).length).toBeLessThan(50 * 1024);
});

function decode(mask: PixelMask) {
  const { count, data, side } = mask;
  const png = Buffer.from(data, "base64");

  expect(png.readUInt32BE(16)).toBe(side);
  expect(png.readUInt32BE(20)).toBe(count * side);

  const start = png.indexOf("IDAT") + 4;
  const rows = inflateSync(
    png.subarray(start, start + png.readUInt32BE(start - 8))
  );
  const stride = side + 1;
  const center = (side - 1) / 2;
  return {
    rows,
    at(x: number, y: number, frame = 0) {
      return rows[(frame * side + y + center) * stride + x + center + 1];
    },
  };
}

test.each(Object.entries(masks))(
  "%s advances to a distinct square of pixels on every step",
  (name, mask) => {
    const { count, side, data } = mask;
    const { rows } = decode(mask);
    const frameSize = (side + 1) * side;
    const frameAt = (i: number) =>
      rows.subarray(i * frameSize, (i + 1) * frameSize);

    expect(rows).toHaveLength(count * frameSize);

    for (let i = 0; i < count; i++) {
      const frame = frameAt(i);

      expect(frame.some(Boolean)).toBe(true);
      expect(frame.equals(frameAt((i + 1) % count)), `frame ${i} repeats`).toBe(
        false
      );
    }
    const Spinner = SPINNERS[name as keyof typeof masks];
    const html = renderToStaticMarkup(<Spinner />);

    expect(html).toContain(`data:image/png;base64,${data}`);
  }
);

test("Hourglass keeps the space outside its two chambers empty", () => {
  const { at } = decode(masks.hourglass);
  for (let frame = 0; frame < masks.hourglass.count; frame++) {
    for (let x = -2; x <= 2; x++) {
      for (let y = -2; y <= 2; y++) {
        expect(at(x, y, frame) > 0).toBe(Math.abs(x) <= Math.abs(y));
      }
    }
  }
});

test("Tide reaches each ring in turn and clears the corners before restarting", () => {
  const { at } = decode(masks.tide);
  const { count } = masks.tide;
  const wave = Array.from({ length: count }, (_, frame) => at(0, 0, frame));

  expect(wave[0]).toBeGreaterThan(wave[1]);
  expect(wave[1]).toBeGreaterThan(wave[2]);
  expect(wave[2]).toBeGreaterThan(wave[3]);
  expect(new Set(wave.slice(3)).size).toBe(1);

  for (let x = -2; x <= 2; x++) {
    for (let y = -2; y <= 2; y++) {
      const delay = Math.abs(x) + Math.abs(y);
      for (let frame = 0; frame < count; frame++) {
        expect(at(x, y, frame)).toBe(wave[(frame + count - delay) % count]);
      }
    }
  }
});

test("Portal keeps the same circular footprint throughout its loop", () => {
  const { at } = decode(masks.portal);
  const radius = (masks.portal.side - 1) / 2;

  expect(at(radius, 0)).toBeGreaterThan(0);
  expect(at(radius, radius)).toBe(0);

  for (let frame = 0; frame < masks.portal.count; frame++) {
    for (let x = -radius; x <= radius; x++) {
      for (let y = -radius; y <= radius; y++) {
        expect(Boolean(at(x, y, frame))).toBe(Boolean(at(-y, x)));
      }
    }
  }
});

test("Vault spaces the rings three pixels apart on all six sides", () => {
  const { at } = decode(masks.vault);
  const radius = (masks.vault.side - 1) / 2;
  const normals = [0, Math.PI / 3, -Math.PI / 3];
  for (let x = -radius; x <= radius; x++) {
    for (let y = -radius; y <= radius; y++) {
      const distance = Math.max(
        ...normals.map((angle) =>
          Math.abs(x * Math.sin(angle) + y * Math.cos(angle))
        )
      );
      const onRing = [0, 3, 6, 9].some((r) => Math.abs(distance - r) < 0.5);

      expect(Boolean(at(x, y))).toBe(onRing);
    }
  }
});

test("Vault passes a single pulse evenly between rings across the loop boundary", () => {
  const { at } = decode(masks.vault);
  const { count } = masks.vault;
  const rings = [0, 3, 6, 9];
  for (const [ring, y] of rings.entries()) {
    const levels = Array.from({ length: count }, (_, frame) => at(0, y, frame));
    const delay = (ring * count) / rings.length;
    const range = Math.max(...levels) - Math.min(...levels);
    let totalChange = 0;
    for (const [i, level] of levels.entries()) {
      expect(level).toBe(at(0, 0, (i - delay + count) % count));

      const next = levels[(i + 1) % levels.length];
      totalChange += Math.abs(next - level);
    }

    expect(range).toBeGreaterThan(0);
    expect(totalChange).toBe(2 * range);
  }
});
