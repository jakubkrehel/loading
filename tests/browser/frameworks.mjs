import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { after, before, describe, test } from "node:test";
import { SPINNER_OPTIONS, SPINNERS } from "loading-dev";
import { createElement as element } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildConsumer, install, standaloneHtml } from "./consumers.mjs";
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
  return [{}, ...options].map((attributes) => ({ Spinner, attributes, slug }));
});

const react = renderToStaticMarkup(
  element(
    "main",
    null,
    ...cases.map(({ Spinner, attributes }) => element(Spinner, attributes))
  )
);

function mismatches(_, expectedHTML) {
  const expected = new DOMParser()
    .parseFromString(expectedHTML, "text/html")
    .querySelector("main");
  const actual = document.querySelector("main").cloneNode(true);
  if (actual.childElementCount !== expected.childElementCount) {
    throw new Error("Missing or unexpected indicators");
  }

  for (const main of [expected, actual]) {
    const ids = new Set();
    for (const svg of main.querySelectorAll("svg")) {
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
    for (const node of main.querySelectorAll("[style]")) {
      node.setAttribute("style", node.style.cssText);
    }
    const comments = document.createTreeWalker(main, NodeFilter.SHOW_COMMENT);
    const markers = [];
    while (comments.nextNode()) {
      markers.push(comments.currentNode);
    }
    for (const marker of markers) {
      marker.remove();
    }
  }
  return Array.from(expected.children).flatMap((node, i) =>
    node.isEqualNode(actual.children[i]) ? [] : [node.className]
  );
}

function motion() {
  return Array.from(document.querySelectorAll("main > span"), (host) => {
    const node = host.shadowRoot?.firstElementChild ?? host;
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
  const [first] = arc.getAnimations({ subtree: true });
  const states = [];
  for (let i = 0; i < 3; i++) {
    if (i) {
      document.querySelector("section button").click();
      await frame();
    }
    const animations = arc.getAnimations({ subtree: true });
    states.push({
      cap: arc.querySelector("circle").getAttribute("stroke-linecap"),
      count: animations.length,
      duration: first.effect.getTiming().duration,
      same: animations[0] === first,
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
  const root = mkdtempSync(resolve("tests/consumer-"));
  before(() => install(root));
  after(() => rmSync(root, { recursive: true, force: true }));

  test("copied HTML includes its styles and scopes each SVG reference", async () => {
    const html = await standaloneHtml(root, cases);
    assert.doesNotMatch(html, /<script|<link|@import/i);
    checkMotion(html);
    const broken = measure(
      () => {
        const failures = [];
        for (const host of document.querySelectorAll("main > span")) {
          const tree = host.shadowRoot ?? host;
          for (const node of tree.querySelectorAll(
            '[fill^="url(#"], [mask^="url(#"]'
          )) {
            const value =
              node.getAttribute("mask") ?? node.getAttribute("fill");
            const target = node
              .getRootNode()
              .getElementById(value.slice(5, -1));
            if (!target || target.closest("svg") !== node.closest("svg")) {
              failures.push(value);
            }
          }
        }
        return failures;
      },
      null,
      html
    );
    assert.deepEqual(broken, []);
  });

  for (const framework of ["vue", "astro", "svelte"]) {
    describe(framework, () => {
      let app;
      before(async () => {
        app = await buildConsumer(resolve(root, framework), framework, cases);
      });

      test("renders the published snippets like React", () => {
        assert.deepEqual(measure(mismatches, react, app.html), []);
      });

      test("loads its own motion styles and respects reduced motion", () => {
        checkMotion(app.html);
      });

      if (framework !== "astro") {
        test("hydrates in place and updates without restarting Arc", () => {
          const running = {
            cap: "round",
            count: 2,
            duration: 800,
            same: true,
            size: 20,
            state: "running",
            steps: 4,
          };
          const paused = {
            cap: "butt",
            count: 2,
            duration: 1200,
            same: true,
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
