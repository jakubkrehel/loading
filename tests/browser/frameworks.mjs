import assert from "node:assert/strict";
import { mkdtempSync, realpathSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { after, before, describe, test } from "node:test";
import { SPINNER_OPTIONS, SPINNERS } from "loading-dev";
import { createElement as element } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildConsumer, install } from "./consumers.mjs";
import { measure, reducedMotion } from "./fixture.mjs";

const props = {
  className: "custom",
  color: "red",
  duration: 1234,
  playState: "paused",
  size: 32,
};

const cases = Object.entries(SPINNERS).flatMap(([slug, Spinner]) => {
  let options = [props];
  for (const { prop, values } of SPINNER_OPTIONS[slug] ?? []) {
    options = options.flatMap((item) =>
      values.map((value) => ({ ...item, [prop]: value }))
    );
  }
  return [{}, ...options].map((attributes) => ({ Spinner, attributes }));
});

const react = renderToStaticMarkup(
  element(
    "main",
    null,
    ...cases.map(({ Spinner, attributes }) => element(Spinner, attributes))
  )
);

function mismatches(_, expectedHTML) {
  function normalize(indicator, ids) {
    const root = indicator.cloneNode(true);
    for (const svg of root.querySelectorAll("svg")) {
      const targets = new Map();
      for (const target of svg.querySelectorAll("[id]")) {
        const { id } = target;
        if (!id || ids.has(id)) {
          throw new Error(`Duplicate SVG id ${id}`);
        }
        ids.add(id);
        target.id = `id-${targets.size}`;
        targets.set(id, target.id);
      }
      for (const node of svg.querySelectorAll("[mask], [fill]")) {
        for (const attr of node.attributes) {
          if (!attr.value.startsWith("url(#")) {
            continue;
          }
          const id = targets.get(attr.value.slice(5, -1));
          if (!id) {
            throw new Error(`Unresolved SVG reference ${attr.value}`);
          }
          attr.value = `url(#${id})`;
        }
      }
    }
    for (const node of [root, ...root.querySelectorAll("[style]")]) {
      node.setAttribute("style", node.style.cssText);
    }
    const walker = document.createTreeWalker(root);
    const ignored = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (
        node.nodeType === Node.COMMENT_NODE ||
        (node.nodeType === Node.TEXT_NODE && !node.textContent.trim())
      ) {
        ignored.push(node);
      }
    }
    for (const node of ignored) {
      node.remove();
    }
    return root;
  }

  function indicators(page) {
    const ids = new Set();
    return Array.from(page.querySelectorAll("main > :not(style)"), (host) =>
      normalize(host, ids)
    );
  }

  const expected = indicators(
    new DOMParser().parseFromString(expectedHTML, "text/html")
  );
  const actual = indicators(document);
  if (actual.length !== expected.length) {
    throw new Error("Missing or unexpected indicators");
  }
  return expected.flatMap((node, i) =>
    node.isEqualNode(actual[i]) ? [] : [node.className]
  );
}

function motion() {
  return Array.from(document.querySelectorAll("main > span"), (node) => {
    const { width, height } = node.getBoundingClientRect();
    const animations = node
      .getAnimations({ subtree: true })
      .map((animation) => {
        const { duration, delay } = animation.effect.getTiming();
        return [
          animation.animationName,
          animation.playState,
          duration,
          Math.round(delay * 1000) / 1000,
          getComputedStyle(animation.effect.target).animationTimingFunction,
        ];
      });
    return { width, height, animations };
  });
}

async function hydrate(_, client) {
  const elements = [...document.querySelectorAll("main *")];
  const ids = elements.map((node) => node.id);
  const script = document.createElement("script");
  script.textContent = client;
  document.body.append(script);
  const frame = () => new Promise(requestAnimationFrame);
  await frame();
  const arc = document.querySelector("section .ld2-arc");
  const leap = document.querySelector("section .ld2-leap");
  let drawing = leap.firstElementChild;
  const [first] = arc.getAnimations({ subtree: true });
  const states = [];
  for (let i = 0; i < 3; i++) {
    if (i) {
      document.querySelector("section button").click();
      await frame();
    }
    if (!leap.isConnected || (i > 0 && leap.firstElementChild === drawing)) {
      throw new Error("Resizing Leap must replace only its drawing");
    }
    drawing = leap.firstElementChild;
    const animations = arc.getAnimations({ subtree: true });
    states.push({
      cap: arc.querySelector("circle").getAttribute("stroke-linecap"),
      count: animations.length,
      duration: first.effect.getTiming().duration,
      same: animations[0] === first,
      leapSize: leap.getBoundingClientRect().width,
      size: arc.getBoundingClientRect().width,
      state: first.playState,
      steps: document.querySelectorAll("section rect").length,
    });
  }
  return {
    retained: elements.every(
      (node, i) => node.isConnected && node.id === ids[i]
    ),
    states,
  };
}

function checkMotion(html) {
  const expectedMotion = measure(motion, null, react);
  const actual = measure(motion, null, html);
  assert.equal(actual.length, cases.length);
  for (const [index, result] of actual.entries()) {
    const { Spinner, attributes } = cases[index];
    assert.deepEqual(
      result,
      expectedMotion[index],
      `${Spinner.name} ${JSON.stringify(attributes)}`
    );
  }
  assert.equal(
    reducedMotion(() => document.getAnimations().length, null, html),
    0
  );
}

describe("spinner examples", () => {
  const root = mkdtempSync(
    resolve(realpathSync(tmpdir()), "loading-consumers-")
  );
  const sources = new Map();
  const frameworks = ["vue", "astro", "svelte"];
  before(async () => {
    const samples = await install(root, frameworks);
    for (const framework of frameworks) {
      sources.set(framework, samples(framework, cases));
    }
  });
  after(() => rmSync(root, { recursive: true, force: true }));

  for (const framework of frameworks) {
    describe(framework, () => {
      const directory = resolve(root, framework);
      let app;
      before(async () => {
        app = await buildConsumer(directory, framework, sources.get(framework));
      });

      test("resolves only its own framework from the packed library", () => {
        const fromPackage = createRequire(
          resolve(directory, "node_modules/loading-dev/package.json")
        );
        const { peerDependencies } = fromPackage("./package.json");
        for (const peer of Object.keys(peerDependencies)) {
          if (peer !== framework) {
            assert.throws(() => fromPackage.resolve(`${peer}/package.json`), {
              code: "MODULE_NOT_FOUND",
            });
          }
        }
      });

      test("renders the published snippets like React", () => {
        assert.deepEqual(measure(mismatches, react, app.html), []);
      });

      test("includes the size and custom class styles without site CSS", () => {
        const demo = measure(
          () => {
            const row = document.querySelector("aside div");
            const [first, second] = Array.from(row.children, (node) =>
              node.getBoundingClientRect()
            );
            return {
              gap: second.left - first.right,
              opacity: getComputedStyle(document.querySelector("aside > span"))
                .opacity,
            };
          },
          null,
          app.html
        );
        assert.deepEqual(demo, { gap: 24, opacity: "0.4" });
      });

      test("loads its own motion styles and respects reduced motion", () => {
        checkMotion(app.html);
      });

      if (framework === "vue" || framework === "svelte") {
        test("hydrates in place, keeps Arc running and restarts only Leap's drawing", () => {
          const running = {
            cap: "round",
            count: 2,
            duration: 800,
            same: true,
            leapSize: 20,
            size: 20,
            state: "running",
            steps: 4,
          };
          const paused = {
            cap: "butt",
            count: 2,
            duration: 1200,
            same: true,
            leapSize: 32,
            size: 32,
            state: "paused",
            steps: 8,
          };
          assert.deepEqual(measure(hydrate, app.client, app.html), {
            retained: true,
            states: [running, paused, running],
          });
        });
      }
    });
  }
});
