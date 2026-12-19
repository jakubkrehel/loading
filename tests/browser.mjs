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
