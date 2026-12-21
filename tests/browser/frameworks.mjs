import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { resolve } from "node:path";
import { after, before, describe, test } from "node:test";
import { pathToFileURL } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import vue from "@vitejs/plugin-vue";
import { build as buildAstro } from "astro";
import { SPINNERS } from "loading-dev";
import { createElement as element } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { build } from "vite";
import { snippetCode } from "../../apps/web/src/lib/code.ts";
import { controls } from "../../frameworks/drawings.ts";
import { measure } from "./fixture.mjs";

const props = {
  className: "custom",
  color: "red",
  duration: 1234,
  playState: "paused",
  size: 32,
};

const cases = Object.entries(SPINNERS).flatMap(([slug, Spinner]) => {
  let options = [props];
  for (const [key, { values }] of Object.entries(controls[slug] ?? {})) {
    options = options.flatMap((item) =>
      values.map((value) => ({ ...item, [key]: value }))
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

function install(root) {
  const dest = resolve(root, "node_modules/loading-dev");
  mkdirSync(dest, { recursive: true });
  const name = execFileSync(
    "npm",
    ["pack", "--silent", "--pack-destination", root],
    { encoding: "utf8" }
  ).trim();
  execFileSync("tar", [
    "-xzf",
    resolve(root, name),
    "-C",
    dest,
    "--strip-components=1",
  ]);
  writeFileSync(
    resolve(root, "package.json"),
    '{"type":"module","private":true}'
  );
}

async function render(root, framework) {
  const pages = resolve(root, "src/pages");
  mkdirSync(pages, { recursive: true });
  const imports = cases
    .map(({ Spinner, attributes }, index) => {
      const file = `Case${index}.${framework}`;
      writeFileSync(
        resolve(root, "src", file),
        snippetCode(Spinner.name, attributes, 100, framework)
      );
      return `import Case${index} from "../${file}";`;
    })
    .join("\n");
  const main = `<main>${cases.map((_, i) => `<Case${i} />`).join("")}</main>`;

  if (framework === "astro") {
    writeFileSync(
      resolve(pages, "index.astro"),
      `---\n${imports}\n---\n${main}`
    );
    await buildAstro({ root, logLevel: "silent" });
    return readFileSync(resolve(root, "dist/index.html"), "utf8");
  }
  const isVue = framework === "vue";
  writeFileSync(
    resolve(pages, `Catalog.${framework}`),
    isVue
      ? `<script setup>\n${imports}\n</script>\n<template>${main}</template>`
      : `<script>\n${imports}\n</script>\n${main}`
  );
  const entry = resolve(root, "entry.js");
  const renderer = isVue
    ? `import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
export default renderToString(createSSRApp(Catalog));`
    : `import { render } from "svelte/server";
export default render(Catalog).body;`;
  writeFileSync(
    entry,
    `import Catalog from "./src/pages/Catalog.${framework}";\n${renderer}`
  );
  await build({
    root,
    plugins: [isVue ? vue() : svelte()],
    logLevel: "silent",
    build: { ssr: entry },
  });
  return (await import(pathToFileURL(resolve(root, "dist/entry.js")).href))
    .default;
}

function mismatches() {
  const [expected, actual] = document.querySelectorAll("main");
  if (actual.childElementCount !== expected.childElementCount) {
    throw new Error("Missing or unexpected indicators");
  }
  for (const main of [expected, actual]) {
    const ids = new Set();
    for (const target of main.querySelectorAll("svg [id]")) {
      const { id } = target;
      const reference = target
        .closest("svg")
        .querySelector(`[mask="url(#${id})"], [fill="url(#${id})"]`);
      if (!reference || ids.has(id)) {
        throw new Error(`Invalid SVG reference ${id}`);
      }
      ids.add(id);
      target.id = "id";
      reference.setAttribute(
        reference.hasAttribute("mask") ? "mask" : "fill",
        "url(#id)"
      );
    }
    for (const node of main.querySelectorAll("[style]")) {
      node.setAttribute("style", node.style.cssText);
    }
  }
  return Array.from(expected.children).flatMap((node, i) =>
    node.isEqualNode(actual.children[i]) ? [] : [node.className]
  );
}

describe("packed framework entries", () => {
  const root = mkdtempSync(resolve("tests/consumer-"));
  before(() => install(root));
  after(() => rmSync(root, { recursive: true, force: true }));

  for (const framework of ["vue", "astro", "svelte"]) {
    test(`${framework} renders the published snippets like React`, async () => {
      const html = await render(resolve(root, framework), framework);
      const markup = (react + html).replaceAll(/<!--.*?-->/gs, "");
      assert.deepEqual(measure(mismatches, null, markup), []);
    });
  }
});
