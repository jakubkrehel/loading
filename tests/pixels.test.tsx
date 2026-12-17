import { gzipSync, inflateSync } from "node:zlib";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import * as masks from "../artwork/masks";
import { SPINNERS } from "../src";

test("keeps a full catalog render under 50 KiB gzipped", () => {
  const html = renderToStaticMarkup(
    Object.entries(SPINNERS).map(([name, Spinner]) => (
      <Spinner key={name} size={24} />
    ))
  );
  expect(gzipSync(html).length).toBeLessThan(50 * 1024);
});

test.each(Object.entries(masks))(
  "%s has one square of pixels per step",
  (name, mask) => {
    const { count, data, side } = mask;
    const png = Buffer.from(data, "base64");
    expect(png.readUInt32BE(16)).toBe(side);
    expect(png.readUInt32BE(20)).toBe(count * side);
    const start = png.indexOf("IDAT") + 4;
    const rows = inflateSync(
      png.subarray(start, start + png.readUInt32BE(start - 8))
    );
    const frameSize = (side + 1) * side;
    expect(rows).toHaveLength(count * frameSize);
    for (let i = 0; i < count; i++) {
      expect(
        rows.subarray(i * frameSize, (i + 1) * frameSize).some(Boolean)
      ).toBe(true);
    }
    const Spinner = SPINNERS[name as keyof typeof masks];
    const html = renderToStaticMarkup(<Spinner />);
    expect(html).toContain(`steps(${count})`);
    expect(html).toContain(`data:image/png;base64,${data}`);
  }
);
