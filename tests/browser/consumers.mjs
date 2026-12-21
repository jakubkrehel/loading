import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import vue from "@vitejs/plugin-vue";
import { build as buildAstro } from "astro";
import { build } from "vite";
import { snippetCode } from "../../apps/web/src/lib/code.ts";

export function install(root) {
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

export async function standaloneHtml(root, cases) {
  const outDir = resolve(root, "html");
  await build({
    configFile: false,
    logLevel: "silent",
    build: { ssr: resolve("apps/web/src/lib/html.ts"), outDir },
  });
  const { htmlExample } = await import(
    pathToFileURL(resolve(outDir, "html.js")).href
  );
  const artwork = JSON.parse(readFileSync("apps/web/build/html.json", "utf8"));
  const snippets = cases.map(({ slug, attributes }) =>
    htmlExample(artwork[slug], [attributes])
  );
  return `<!doctype html><main>${snippets.join("\n")}</main>`;
}

export async function buildConsumer(root, framework, cases) {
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
