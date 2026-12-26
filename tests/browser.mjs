import assert from "node:assert/strict";
import { test } from "node:test";
import { SPINNERS } from "loading-dev";
import "./browser/frameworks.mjs";
import "./browser/grids.mjs";
import "./browser/mount.mjs";
import "./browser/pixels.mjs";
import {
  measure,
  measureBlocks,
  opacityFrames,
  reducedMotion,
} from "./browser/fixture.mjs";

test("all loaders stay inline in a paragraph and respect layered utilities", () => {
  const failures = measure(() =>
    Array.from(document.querySelectorAll("p"))
      .filter((p) => {
        const [visible, hidden] = p.children;
        if (!visible || !hidden) {
          return true;
        }
        const rect = visible.getBoundingClientRect();
        const animations = visible.getAnimations({ subtree: true });
        return (
          rect.width !== 24 ||
          rect.height !== 24 ||
          !animations.length ||
          animations.some((a) => a.playState !== "paused") ||
          hidden.getClientRects().length ||
          hidden.getAnimations({ subtree: true }).length
        );
      })
      .map((p) => p.id)
  );
  assert.deepEqual(failures, []);
});

test("fading trails reach peak brightness on each beat", () => {
  const latePeaks = measure((_spinner, _data, motion) =>
    Array.from(document.querySelectorAll("p")).flatMap((p) => {
      const animations = p.firstElementChild.getAnimations({ subtree: true });
      if (!animations[0]?.animationName.endsWith("-fade")) {
        return [];
      }
      return animations.flatMap((a) => {
        const cell = a.effect.target;
        const step = Number(cell.style.getPropertyValue("--ld-step"));
        a.currentTime = (motion[p.id] * step) / animations.length;
        return Number(getComputedStyle(cell).opacity) > 0.999
          ? []
          : [{ name: p.id, step }];
      });
    })
  );
  assert.deepEqual(latePeaks, []);
});

test("fades and linear rotations end one iteration in 100 cycles", () => {
  const rare = measure((spinner, _data, motion) =>
    Object.keys(motion).filter((name) => {
      const { animations, seek } = spinner(name);
      function iterations(cycles) {
        seek(cycles);
        return animations.map(
          ({ effect }) => effect.getComputedTiming().currentIteration
        );
      }
      const start = iterations(0);
      return iterations(100).some((end, i) => end - start[i] === 1);
    })
  );
  assert.deepEqual(rare, [
    "arc",
    "atom",
    "chevrons",
    "circular-dots",
    "classic",
    "classic-v2",
    "clock",
    "comet",
    "dual",
    "loading",
    "orbit",
    "radar",
    "ring",
    "snake",
    "swirl",
  ]);
});

test("every cycle looks like the first, also where an iteration wraps", () => {
  const drifting = measure((spinner, _data, motion) =>
    Object.keys(motion).filter((name) => {
      const { animations, seek } = spinner(name);
      function look(cycles) {
        seek(cycles);
        return animations.flatMap(({ effect }) => {
          const { opacity, transform } = getComputedStyle(effect.target);
          return `${opacity} ${transform}`.match(/-?\d[\d.e-]*/g).map(Number);
        });
      }
      return [0.01, 0.13, 0.37, 0.61, 0.89, 0.99].some((phase) => {
        const first = look(phase);
        return [2, 50, 98, 100, 102].some((cycle) =>
          look(cycle + phase).some(
            (value, i) => Math.abs(value - first[i]) > 0.001
          )
        );
      });
    })
  );
  assert.deepEqual(drifting, []);
});

if (process.env.AGENT_BROWSER_ARGS?.includes("--force-high-contrast")) {
  test("Chrome applied the requested high-contrast palette", () => {
    assert.ok(measure(() => matchMedia("(forced-colors: active)").matches));
  });
}

test("Steps spends the same time filling and clearing the row", () => {
  const steps = opacityFrames("steps", 16);
  const dim = Math.min(...steps[0]);
  const counts = steps.map(
    (frame) => frame.filter((level) => level > dim).length
  );
  assert.deepEqual(
    counts,
    [1, 2, 3, 4, 3, 2, 1, 0].flatMap((n) => [n, n])
  );
});

test("Bouncing dots peak a third of a full bounce apart", () => {
  const bounces = measure((spinner) => {
    const { animations: dots } = spinner("bouncing-dots");
    const { duration } = dots[0].effect.getTiming();
    return dots.map((dot, i) => {
      dot.currentTime = duration * (1 + (2 * i) / dots.length);
      return dot.effect.target.getBoundingClientRect().top;
    });
  });
  assert.ok(Math.max(...bounces) - Math.min(...bounces) < 0.01);
});

test("Snake closes its loop at the same position with both stroke caps", () => {
  const snakeSeams = measure(() => {
    const dash = document.querySelector("#snake .ld2-snake-dash");
    const [stretch] = dash.getAnimations();
    const { duration } = stretch.effect.getTiming();
    const points = Array.from({ length: 100 }, (_, i) =>
      dash.getPointAtLength((dash.getTotalLength() * (i + 0.5)) / 100)
    );
    const stroke = (phase) => {
      stretch.currentTime = duration * phase;
      return points.map((point) => dash.isPointInStroke(point));
    };
    return ["round", "butt"].filter((cap) => {
      dash.style.strokeLinecap = cap;
      const start = stroke(0);
      return (
        !start.includes(true) || start.join(",") !== stroke(0.99999).join(",")
      );
    });
  });
  assert.deepEqual(snakeSeams, []);
});

test("reduced motion stops all loaders", () => {
  const reduced = reducedMotion(() => ({
    total: document.querySelectorAll("p > span:not(.hidden)").length,
    animations: document.getAnimations().length,
  }));
  assert.equal(reduced.total, Object.keys(SPINNERS).length);
  assert.equal(reduced.animations, 0);
});

for (const legacyFirst of [true, false]) {
  test(`Blocks coexists with the original stylesheet loaded ${legacyFirst ? "first" : "last"}`, () => {
    const { originalHeight, heights } = measureBlocks(legacyFirst);
    assert.equal(originalHeight, 24);
    assert.equal(heights.length, 9);
    assert.ok(heights.every((height) => height > 0 && height < 8));
  });
}
