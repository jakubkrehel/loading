import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import * as masks from "../../artwork/masks.ts";
import { measure } from "./fixture.mjs";

test("the package ships each pixel mask in a separate module", () => {
  const dist = new URL("../../dist/", import.meta.url);
  const modules = readdirSync(dist)
    .filter((file) => file.endsWith(".js"))
    .map((file) => readFileSync(new URL(file, dist), "utf8"));
  const owners = Object.entries(masks).map(([name, { data }]) => {
    const matches = modules.filter((source) => source.includes(data));
    assert.equal(matches.length, 1, name);
    return matches[0];
  });
  assert.equal(new Set(owners).size, owners.length);
});

const frameCounts = Object.fromEntries(
  Object.entries(masks).map(([name, mask]) => [name, mask.count])
);

test("each pixel mask image is available before resolving CSS variables", () => {
  const images = measure(
    () =>
      Array.from(document.styleSheets)
        .flatMap((sheet) => Array.from(sheet.cssRules))
        .filter((rule) => rule.style?.maskImage?.includes("data:image/png"))
        .length
  );
  assert.equal(images, Object.keys(frameCounts).length);
});

test("each pixel spinner advances exactly one mask frame per step", () => {
  const misplacedFrames = measure(
    (spinner, counts) =>
      Object.entries(counts).flatMap(([name, count]) => {
        const pixels = (value) => Math.round(value * devicePixelRatio);
        const failures = [];
        for (const size of [12, 16, 20, 24, 40, 48, 96]) {
          const { animations, seek } = spinner(name, size);
          const sprite = animations[0].effect.target;
          const style = getComputedStyle(sprite);
          const height = sprite.getBoundingClientRect().height;
          const [maskWidth, maskHeight] = style.maskSize
            .split(" ")
            .map(parseFloat);
          if (
            !height ||
            height > size ||
            pixels(maskWidth) !== pixels(height) ||
            pixels(maskHeight) !== pixels(count * height)
          ) {
            failures.push({ name, size, height, maskWidth, maskHeight });
          }
          for (let step = 0; step <= 2 * count; step++) {
            const frame = Math.floor(step / 2) % count;
            seek(step / (2 * count));
            const y = Number.parseFloat(style.maskPosition.split(" ")[1]);
            if (pixels(-y) !== pixels(frame * height)) {
              failures.push({ name, size, frame, y });
            }
          }
        }
        return failures;
      }),
    frameCounts
  );
  assert.deepEqual(misplacedFrames, []);
});

test("pixel masks use the foreground color in the active palette", () => {
  const invisiblePixels = measure(
    (spinner, names) =>
      names.filter((name) => {
        const { root, drawing } = spinner(name);
        return (
          getComputedStyle(drawing.firstElementChild).backgroundColor !==
          getComputedStyle(root).color
        );
      }),
    Object.keys(frameCounts)
  );
  assert.deepEqual(invisiblePixels, []);
});

test("every matrix fits all its rows and columns, including at 12px", () => {
  const grids = Object.entries(masks)
    .filter(([, mask]) => mask.grid)
    .map(([name, mask]) => [name, mask.grid.cells]);
  assert.ok(grids.length);
  const clipped = measure((spinner, matrices) => {
    const failures = [];
    for (const [name, cells] of matrices) {
      for (const size of [10, 11, 12, 13, 14, 16, 20, 24, 40, 48, 96]) {
        const { drawing } = spinner(name, size);
        const box = drawing.getBoundingClientRect();
        const pitch = Math.round(
          Number.parseFloat(getComputedStyle(drawing).maskSize) *
            devicePixelRatio
        );
        const trailingGutter = pitch > 1 ? 1 : 0;
        const required = pitch * cells - trailingGutter;
        const width = Math.round(box.width * devicePixelRatio);
        if (
          !pitch ||
          width < required ||
          width > cells * pitch ||
          box.width !== box.height
        ) {
          failures.push({ name, size, width, pitch, cells });
        }
      }
    }
    return failures;
  }, grids);
  assert.deepEqual(clipped, []);
});

test("Vault retains a center pixel at small sizes", () => {
  const widths = measure((spinner) =>
    [16, 20, 24, 40].map(
      (size) => spinner("vault", size).drawing.getBoundingClientRect().width
    )
  );
  for (const width of widths) {
    assert.equal(width % 2, 1);
  }
});

test("Beacon and Bloom stay within a pixel of each other at small and card sizes", () => {
  const compactPixels = measure((spinner) =>
    [16, 20, 24, 40].map((size) => {
      const width = (name) =>
        spinner(name, size).drawing.getBoundingClientRect().width;
      return { beaconWidth: width("beacon"), bloomWidth: width("bloom") };
    })
  );
  for (const { beaconWidth, bloomWidth } of compactPixels) {
    assert.ok(Math.abs(beaconWidth - bloomWidth) <= 1);
  }
});
