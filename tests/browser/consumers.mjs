import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import vue from "@vitejs/plugin-vue";
import { build as buildAstro } from "astro";
import { build } from "vite";

export async function install(root, frameworks) {
  const name = execFileSync(
    "npm",
    ["pack", "--silent", "--pack-destination", root],
    { encoding: "utf8" }
  ).trim();
  for (const framework of frameworks) {
    const modules = resolve(root, framework, "node_modules");
    const dest = resolve(modules, "loading-dev");
    mkdirSync(dest, { recursive: true });
    execFileSync("tar", [
      "-xzf",
      resolve(root, name),
      "-C",
      dest,
      "--strip-components=1",
    ]);
    symlinkSync(
      realpathSync(resolve("node_modules", framework)),
      resolve(modules, framework),
      "junction"
    );
  }
  writeFileSync(
    resolve(root, "package.json"),
    '{"type":"module","private":true}'
  );
  const outDir = resolve(root, "examples");
  await build({
    configFile: false,
    logLevel: "silent",
    resolve: { alias: { "@": resolve("apps/web/src") } },
    ssr: { noExternal: true },
    build: { ssr: resolve("tests/browser/fixtures/examples.mjs"), outDir },
  });
  const { samples } = await import(
    pathToFileURL(resolve(outDir, "examples.js")).href
  );
  return samples;
}

export async function buildConsumer(
  root,
  framework,
  { snippets, size, classes }
) {
  const pages = resolve(root, "src/pages");
  mkdirSync(pages, { recursive: true });
  const imports = [...snippets, size, classes]
    .map((source, index) => {
      const file = `Case${index}.${framework}`;
      writeFileSync(resolve(root, "src", file), source);
      return `import Case${index} from "../${file}";`;
    })
    .join("\n");
  const main = `<main>${snippets.map((_, i) => `<Case${i} />`).join("")}</main><aside><Case${snippets.length} /><Case${snippets.length + 1} /></aside>`;

  if (framework === "astro") {
    writeFileSync(
      resolve(pages, "index.astro"),
      `---\n${imports}\n---\n${main}`
    );
    await buildAstro({
      root,
      logLevel: "silent",
      build: { inlineStylesheets: "always" },
    });
    return { html: readFileSync(resolve(root, "dist/index.html"), "utf8") };
  }

  const isVue = framework === "vue";
  const update = `update.${framework}`;
  copyFileSync(
    new URL(`fixtures/${update}.fixture`, import.meta.url),
    resolve(pages, update)
  );
  const setup = `${imports}\nimport Update from "./${update}";`;
  const body = `${main}<Update />`;
  writeFileSync(
    resolve(pages, `Catalog.${framework}`),
    isVue
      ? `<script setup>\n${setup}\n</script>\n<template>${body}</template>`
      : `<script>\n${setup}\n</script>\n${body}`
  );
  const entry = `import Catalog from "./src/pages/Catalog.${framework}";\n`;
  const server = resolve(root, "server.js");
  const client = resolve(root, "client.js");
  writeFileSync(
    server,
    entry +
      (isVue
        ? `import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
export default renderToString(createSSRApp(Catalog));`
        : `import { render } from "svelte/server";
export default render(Catalog).body;`)
  );
  writeFileSync(
    client,
    entry +
      (isVue
        ? `import { createSSRApp } from "vue";
createSSRApp(Catalog).mount("#app");`
        : `import { hydrate } from "svelte";
hydrate(Catalog, {target: document.getElementById("app")});`)
  );

  const compile = (options) =>
    build({
      root,
      plugins: [isVue ? vue() : svelte()],
      logLevel: "silent",
      define: { "process.env.NODE_ENV": JSON.stringify("production") },
      build: options,
    });
  await Promise.all([
    compile({ ssr: server, outDir: "server" }),
    compile({
      lib: {
        entry: client,
        formats: ["iife"],
        name: "Catalog",
        fileName: () => "client.js",
        cssFileName: "client",
      },
    }),
  ]);

  const rendered = await import(
    pathToFileURL(resolve(root, "server/server.js")).href
  );
  const css = readFileSync(resolve(root, "dist/client.css"), "utf8");
  return {
    html: `<!doctype html><style>${css}</style><div id="app">${await rendered.default}</div>`,
    client: readFileSync(resolve(root, "dist/client.js"), "utf8"),
  };
}
