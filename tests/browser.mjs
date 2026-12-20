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

const squareGrids = {
  circuit: { side: 4, cells: 12, steps: 12 },
  counterturn: { side: 4, cells: 16, steps: 12 },
  diamond: { side: 5, cells: 8, steps: 4 },
  drizzle: { side: 5, cells: 25, steps: 10 },
  echo: { side: 5, cells: 25, steps: 3 },
  flare: { side: 5, cells: 17, steps: 4 },
  loom: { side: 4, cells: 16, steps: 4 },
  meter: { side: 5, cells: 25, steps: 10 },
  ribbon: { side: 5, cells: 25, steps: 7 },
  slalom: { side: 4, cells: 16, steps: 16 },
  sweep: { side: 5, cells: 25, steps: 16 },
};

if (process.env.AGENT_BROWSER_ARGS?.includes("--force-high-contrast")) {
  const forcedColors = evaluate(
    'matchMedia("(forced-colors: active)").matches'
  );
  test("Chrome applied the requested high-contrast palette", () => {
    assert.ok(forcedColors);
  });
}

const squareFailures =
  evaluate(`Object.entries(${JSON.stringify(squareGrids)}).flatMap(([name, { side, cells: count }]) => {
  const spinner = document.getElementById(name).firstElementChild;
  const grid = spinner.firstElementChild;
  const cells = [...grid.children];
  return [2, 6, 7, 8, 9, 10.75, 13.75, 14, 16, 20, 24, 48, 96].filter(size => {
    spinner.style.setProperty("--ld-size", size + "px");
    const frame = spinner.getBoundingClientRect();
    const { gridTemplateColumns, gridTemplateRows } = getComputedStyle(grid);
    if (gridTemplateColumns !== gridTemplateRows || gridTemplateColumns.split(" ").length !== side) return true;
    const boxes = cells.map(cell => cell.getBoundingClientRect());
    return cells.length !== count || cells.some((cell, i) => {
      const { width, height, x, y, right, bottom } = boxes[i];
      const style = getComputedStyle(cell);
      return !width || width !== height || width !== boxes[0].width ||
        x < frame.left || y < frame.top || right > frame.right || bottom > frame.bottom ||
        cell.children.length || style.borderRadius !== "0px" ||
        style.backgroundColor !== style.color || style.maskImage !== "none" ||
        boxes.some((other, j) => i !== j &&
          Math.max(Math.abs(x - other.x), Math.abs(y - other.y)) <= width);
    });
  }).map(size => ({ name, size }));
})`);
test("square grids keep solid, separated cells in the foreground color", () => {
  assert.deepEqual(squareFailures, []);
});

const stepFailures =
  evaluate(`Object.entries(${JSON.stringify(squareGrids)}).flatMap(([name, { steps }]) => {
  const grid = document.querySelector("#" + name + " .ld2-" + name + "-drawing");
  const animations = grid.getAnimations({subtree: true});
  const { duration } = animations[0].effect.getTiming();
  const sample = frame => {
    for (const a of animations) a.currentTime = duration * frame / steps;
    return animations.map(a => getComputedStyle(a.effect.target).opacity);
  };
  const seen = new Set();
  for (let i = 0; i < steps; i++) {
    const start = sample(i);
    const frame = start.join();
    if (!start.includes("1") || seen.has(frame) || frame !== sample(i + 0.99).join()) {
      return [{ name, beat: i }];
    }
    seen.add(frame);
  }
  return [];
})`);
test("each step holds a distinct frame with a fully lit square", () => {
  assert.deepEqual(stepFailures, []);
});

const flare = evaluate(`(() => {
  const grid = document.querySelector("#flare .ld2-flare-drawing");
  const cells = [...grid.children];
  const center = cells[8];
  const side = center.getBoundingClientRect().width;
  const animations = grid.getAnimations({subtree: true});
  const { duration } = animations[0].effect.getTiming();
  return Array.from({length: 4}, (_, i) => {
    for (const a of animations) a.currentTime = duration * i / 4;
    if (cells.some(cell => {
      const { width, height } = cell.getBoundingClientRect();
      return width !== side || height !== side;
    })) return "resized";
    return cells.filter(cell => getComputedStyle(cell).opacity === "1").map(cell => {
      const style = getComputedStyle(cell);
      return style.gridRowStart + "/" + style.gridColumnStart;
    });
  });
})()`);
test("Flare lights a plus then an X with full-size squares and a steady center", () => {
  assert.deepEqual(flare, [
    ["2/3", "3/2", "3/3", "3/4", "4/3"],
    ["1/3", "3/1", "3/3", "3/5", "5/3"],
    ["2/2", "2/4", "3/3", "4/2", "4/4"],
    ["1/1", "1/5", "3/3", "5/1", "5/5"],
  ]);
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
