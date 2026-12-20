import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { after, test } from "node:test";
import { SPINNERS } from "loading-dev";
import { createElement as element } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import * as masks from "../artwork/masks.ts";

function browser(args, input) {
  return execFileSync("agent-browser", ["--session", "loading", ...args], {
    encoding: "utf8",
    input,
  });
}

function evaluate(script) {
  return JSON.parse(browser(["eval", "--stdin"], script));
}

browser(["tab", "new", "about:blank"]);
browser(["set", "media", "light"]);
after(() => browser(["tab", "close"]));

function render(children) {
  const page = renderToStaticMarkup(
    element(
      "html",
      null,
      element(
        "head",
        null,
        element(
          "style",
          null,
          "@layer theme, base, components, utilities; @layer utilities { .hidden {display:none} }"
        )
      ),
      element("body", null, children)
    )
  );

  evaluate(
    `document.open();document.write(${JSON.stringify(page)});document.close();true`
  );
}

function checkInlineLoaders() {
  render(
    Object.entries(SPINNERS).map(([name, Spinner]) =>
      element(
        "p",
        { key: name, id: name },
        element(Spinner, { size: 24, playState: "paused" }),
        element(Spinner, { className: "hidden" })
      )
    )
  );
  return evaluate(`Array.from(document.querySelectorAll("p")).filter(p => {
    const [visible, hidden] = p.children;
    if (!visible || !hidden) return true;
    const rect = visible.getBoundingClientRect();
    const animations = visible.getAnimations({subtree:true});
    return rect.width !== 24 || rect.height !== 24 ||
      !animations.length || animations.some(a => a.playState !== "paused") ||
      hidden.getClientRects().length || hidden.getAnimations({subtree:true}).length;
  }).map(p => p.id)`);
}

const failures = checkInlineLoaders();

test("all loaders stay inline in a paragraph and respect layered utilities", () => {
  assert.deepEqual(failures, []);
});

const frameCounts = Object.fromEntries(
  Object.entries(masks).map(([name, mask]) => [name, mask.count])
);
const misplacedFrames =
  evaluate(`Object.entries(${JSON.stringify(frameCounts)}).flatMap(([name, count]) => {
  const spinner = document.getElementById(name).firstElementChild;
  const [animation] = spinner.getAnimations({subtree: true});
  const { duration } = animation.effect.getTiming();
  const sprite = animation.effect.target;
  const style = getComputedStyle(sprite);
  const failures = [];
  for (let frame = 0; frame < count; frame++) {
    animation.currentTime = duration * (frame + 0.5) / count;
    const y = parseFloat(style.maskPosition.split(" ")[1]);
    const height = parseFloat(style.maskSize.split(" ")[1]) / 100;
    const actual = y * (height - 1) / 100;
    if (!(Math.abs(actual - frame) < 0.001)) failures.push({ name, frame, actual });
  }
  return failures;
})`);
test("each pixel spinner advances exactly one mask frame per step", () => {
  assert.deepEqual(misplacedFrames, []);
});

const squareFailures = evaluate(`[
  ["circuit", 4, 12], ["loom", 4, 16], ["echo", 5, 25]
].flatMap(([name, side, count]) => {
  const spinner = document.getElementById(name).firstElementChild;
  const grid = spinner.firstElementChild;
  const cells = [...grid.children];
  return [14, 16, 24, 48].filter(size => {
    spinner.style.setProperty("--ld-size", size + "px");
    const { gridTemplateColumns, gridTemplateRows } = getComputedStyle(grid);
    if (gridTemplateColumns !== gridTemplateRows || gridTemplateColumns.split(" ").length !== side) return true;
    const boxes = cells.map(cell => cell.getBoundingClientRect());
    return cells.length !== count || cells.some((cell, i) => {
      const { width, height, x, y } = boxes[i];
      const style = getComputedStyle(cell);
      return !width || width !== height || width !== boxes[0].width ||
        cell.children.length || style.borderRadius !== "0px" ||
        style.backgroundColor !== style.color || style.maskImage !== "none" ||
        boxes.some((other, j) => i !== j &&
          Math.max(Math.abs(x - other.x), Math.abs(y - other.y)) <= width);
    });
  }).map(size => ({ name, size }));
})`);
test("square grids keep solid, sharp, separated cells at small sizes", () => {
  assert.deepEqual(squareFailures, []);
});

const stepFailures = evaluate(`Object.entries({
  circuit: 12, counterturn: 12, diamond: 4, drizzle: 10, echo: 3,
  loom: 4, meter: 10, ribbon: 7, slalom: 16, sweep: 16
}).flatMap(([name, count]) => {
  const grid = document.querySelector("#" + name + " .ld2-" + name + "-drawing");
  const animations = grid.getAnimations({subtree: true});
  const { duration } = animations[0].effect.getTiming();
  const sample = frame => {
    for (const a of animations) a.currentTime = duration * frame / count;
    return Array.from(grid.children, cell => getComputedStyle(cell).opacity).join(",");
  };
  for (let i = 0; i < count; i++) {
    const start = sample(i);
    if (start !== sample(i + 0.99) || start === sample(i + 1)) return [name];
  }
  return [];
})`);
test("stepped square grids hold each frame until the next beat", () => {
  assert.deepEqual(stepFailures, []);
});

const circuit = evaluate(`(() => {
  const grid = document.querySelector("#circuit .ld2-circuit-drawing");
  const cells = [...grid.children];
  const animations = grid.getAnimations({subtree: true});
  const { duration } = animations[0].effect.getTiming();
  return cells.map((_, i) => {
    for (const a of animations) a.currentTime = duration * (i + 0.5) / cells.length;
    const levels = cells.map(cell => Number(getComputedStyle(cell).opacity));
    const peak = getComputedStyle(cells[levels.indexOf(Math.max(...levels))]);
    return peak.gridRowStart + "/" + peak.gridColumnStart;
  });
})()`);
test("Circuit lights all twelve positions clockwise around an empty center", () => {
  assert.deepEqual(circuit, [
    "1/1",
    "1/2",
    "1/3",
    "1/4",
    "2/4",
    "3/4",
    "4/4",
    "4/3",
    "4/2",
    "4/1",
    "3/1",
    "2/1",
  ]);
});

const meter = evaluate(`(() => {
  const grid = document.querySelector("#meter .ld2-meter-drawing");
  const animations = grid.getAnimations({subtree: true});
  const { duration } = animations[0].effect.getTiming();
  for (let i = 0; i < 40; i++) {
    for (const a of animations) a.currentTime = duration * i / 40;
    const levels = Array.from(grid.children, cell => Number(getComputedStyle(cell).opacity));
    if (levels.length !== 25 || levels.slice(0, -5).some((level, index) => level > levels[index + 5])) return i;
  }
  return null;
})()`);
test("Meter never lights a square above a gap", () => {
  assert.equal(meter, null);
});

browser(["set", "media", "light", "reduced-motion"]);
const reduced = evaluate(`({
  total: document.querySelectorAll("p > span:not(.hidden)").length,
  animations: document.getAnimations().length
})`);
test("reduced motion stops all loaders", () => {
  assert.equal(reduced.total, Object.keys(SPINNERS).length);
  assert.equal(reduced.animations, 0);
});

browser(["set", "media", "light"]);
for (const legacyFirst of [true, false]) {
  const legacy = element(
    "style",
    { href: "ld-blocks", precedence: "loading-dev", key: "old" },
    ".ld-blocks { display:grid; width:24px; height:24px } .ld-blocks-cell { height: 24px }"
  );
  const current = element(SPINNERS.blocks, { key: "new", size: 24 });
  const original = element(
    "div",
    { key: "original", className: "ld-blocks" },
    element("div", { className: "ld-blocks-cell" })
  );
  render(
    legacyFirst ? [legacy, original, current] : [current, legacy, original]
  );
  const originalHeight = evaluate(
    'document.querySelector(".ld-blocks-cell").offsetHeight'
  );
  const heights = evaluate(
    `Array.from(document.querySelectorAll("body > span > span > span"), cell => cell.offsetHeight)`
  );
  test(`Blocks coexists with the original stylesheet loaded ${legacyFirst ? "first" : "last"}`, () => {
    assert.equal(originalHeight, 24);
    assert.equal(heights.length, 9);
    assert.ok(heights.every((height) => height > 0 && height < 8));
  });
}
