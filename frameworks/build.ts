import { mkdirSync, writeFileSync } from "node:fs";
import { SPINNERS, type SpinnerName } from "../dist/index.js";
import {
  type Artwork,
  type Drawing,
  drawing,
  htmlArtwork,
} from "./drawings.ts";
import { component, type Framework } from "./templates.ts";

const dist = new URL("../dist/", import.meta.url);
const drawings = await Promise.all(
  (Object.keys(SPINNERS) as SpinnerName[]).map(async (slug) => {
    const { artwork }: { artwork?: Artwork } = await import(
      `../dist/${slug}.js`
    );
    return drawing(slug, SPINNERS[slug], artwork);
  })
);

function write(path: string, source: string) {
  writeFileSync(new URL(path, dist), `${source.trim()}\n`);
}

const shared = `export * from "../options.js";
export { DURATION_VAR, PLAY_STATE_VAR, SPINNER_MOTION } from "../motion.js";`;

const types = {
  astro: `import type { HTMLAttributes } from "astro/types";
type Class = HTMLAttributes<"span">["class"];
type Indicator<P> = (props: P) => astroHTML.JSX.Element;`,
  svelte: `import type { Component as Indicator } from "svelte";
import type { HTMLAttributes } from "svelte/elements";
type Class = HTMLAttributes<HTMLSpanElement>["class"];`,
  vue: `import type { DefineComponent as Indicator, HTMLAttributes } from "vue";
type Class = HTMLAttributes["class"];`,
};

function declaration({ name, slug }: Drawing) {
  return `export type ${name}Props = SpinnerProps & OptionsFor<"${slug}">;
export declare const ${name}: Indicator<${name}Props>;`;
}

function build(framework: Framework) {
  mkdirSync(new URL(framework, dist), { recursive: true });
  const imports = [];
  const registry = [];
  const signatures = [];
  for (const item of drawings) {
    const { name, slug } = item;
    const filename = `${name}.${framework}`;
    write(`${framework}/${filename}`, component(item, framework));
    imports.push(`import ${name} from "./${filename}";`);
    registry.push(`  "${slug}": ${name},`);
    signatures.push(`  "${slug}": typeof ${name};`);
  }
  write(
    `${framework}/index.ts`,
    `${imports.join("\n")}
${shared}
export { ${drawings.map(({ name }) => name).join(", ")} };
export const SPINNERS = {
${registry.join("\n")}
};`
  );

  write(
    `${framework}/index.d.ts`,
    `import type { OptionsFor } from "../options.js";
import type { SpinnerProps as BaseProps } from "../types.js";
export type { SpinnerName } from "../motion.js";
${shared}
${types[framework]}
export type SpinnerProps = Omit<BaseProps, "className"> & { class?: Class };
${drawings.map(declaration).join("\n")}
export declare const SPINNERS: {
${signatures.join("\n")}
};`
  );
}

mkdirSync(new URL("styles", dist), { recursive: true });
for (const { slug, css } of drawings) {
  write(`styles/${slug}.css`, css);
}
build("astro");
build("svelte");
build("vue");

const showcase = new URL("../apps/web/build/", import.meta.url);
mkdirSync(showcase, { recursive: true });
const html = Object.fromEntries(
  drawings.map((item) => [item.slug, htmlArtwork(item, SPINNERS[item.slug])])
);
writeFileSync(new URL("html.json", showcase), JSON.stringify(html));
