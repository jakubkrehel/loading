import { mkdirSync, writeFileSync } from "node:fs";
import type * as Library from "../src/index.ts";
import { type Drawing, drawing } from "./drawings.ts";
import { component, type Framework } from "./templates.ts";

const dist = new URL("../dist/", import.meta.url);
const { SPINNERS }: typeof Library = await import(
  new URL("index.js", dist).href
);
const drawings = Object.entries(SPINNERS).map(([slug, Spinner]) =>
  drawing(slug as Library.SpinnerName, Spinner)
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

function declaration({ name, options }: Drawing) {
  const fields = options.map(([key, type]) => `${key}?: Options.${type}`);
  const extra = fields.length ? ` & { ${fields.join("; ")} }` : "";
  return `export type ${name}Props = SpinnerProps${extra};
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
    `import type * as Options from "../options.js";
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
