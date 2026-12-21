import type * as Library from "loading-dev";
import type { SpinnerName, SpinnerOptions, SpinnerProps } from "loading-dev";
import type { ComponentFramework } from "./frameworks";

export type ElementProps = Partial<SpinnerProps & SpinnerOptions>;

export const DEMO_ROW = "flex items-center gap-6";

const PRINT_WIDTH = 80;

const INDENT = "  ";

type PascalCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Capitalize<Head>}${PascalCase<Tail>}`
  : Capitalize<S>;

type ComponentNames = { [S in SpinnerName]: PascalCase<S> };

export type ComponentName = ComponentNames[SpinnerName];

({}) satisfies Record<Exclude<ComponentName, keyof typeof Library>, never>;

export function pascalCase(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function componentName(slug: SpinnerName): ComponentName {
  return pascalCase(slug) as ComponentName;
}

function indent(level: number, line: string): string {
  return `${INDENT.repeat(level)}${line}`;
}

function attribute(
  name: string,
  value: number | string,
  framework: ComponentFramework
): string {
  if (name === "className" && framework !== "react") {
    return `class="${value}"`;
  }
  if (framework === "vue") {
    if (typeof value === "number") {
      return `:${name}="${value}"`;
    }
    if (name === "playState") {
      return `play-state="${value}"`;
    }
  }
  return typeof value === "string"
    ? `${name}="${value}"`
    : `${name}={${value}}`;
}

function element(
  framework: ComponentFramework,
  name: ComponentName,
  props: ElementProps,
  level: number
): string[] {
  const attrs = Object.entries(props)
    .filter(
      (entry): entry is [string, number | string] => entry[1] !== undefined
    )
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => attribute(key, value, framework));
  const tag = `<${[name, ...attrs].join(" ")} />`;
  const compact = indent(level, tag);
  const inlineReturn = framework === "react" && level === 1;
  const line = inlineReturn ? indent(level, `return ${tag};`) : compact;
  if (line.length <= PRINT_WIDTH) {
    return [line];
  }
  const depth = inlineReturn ? level + 1 : level;
  const lines = [
    indent(depth, `<${name}`),
    ...attrs.map((attr) => indent(depth + 1, attr)),
    indent(depth, "/>"),
  ];
  return inlineReturn
    ? [indent(1, "return ("), ...lines, indent(1, ");")]
    : lines;
}

function body(
  framework: ComponentFramework,
  name: ComponentName,
  elements: ElementProps[],
  opacity: number
): string[] {
  const react = framework === "react";
  const level = Number(react || framework === "vue");
  if (elements.length === 1 && opacity === 100) {
    return element(framework, name, elements[0], level);
  }
  let wrapper = attribute("className", DEMO_ROW, framework);
  if (opacity !== 100) {
    wrapper = react
      ? `style={{ opacity: ${opacity / 100} }}`
      : `style="opacity: ${opacity / 100}"`;
  }
  const depth = react ? 2 : level;
  const lines = [
    indent(depth, `<div ${wrapper}>`),
    ...elements.flatMap((props) => element(framework, name, props, depth + 1)),
    indent(depth, "</div>"),
  ];
  return react ? [indent(1, "return ("), ...lines, indent(1, ");")] : lines;
}

export function exampleCode(
  name: ComponentName,
  suffix: string,
  elements: ElementProps[],
  framework: ComponentFramework = "react",
  opacity = 100
): string {
  const lines = body(framework, name, elements, opacity);
  const path =
    framework === "react" ? "loading-dev" : `loading-dev/${framework}`;
  const statement = `import { ${name} } from "${path}";`;
  switch (framework) {
    case "react":
      return [
        statement,
        "",
        `export function ${name}${suffix}() {`,
        ...lines,
        "}",
      ].join("\n");
    case "vue":
      return [
        "<script setup>",
        statement,
        "</script>",
        "",
        "<template>",
        ...lines,
        "</template>",
      ].join("\n");
    case "astro":
      return ["---", statement, "---", "", ...lines].join("\n");
    case "svelte":
      return ["<script>", indent(1, statement), "</script>", "", ...lines].join(
        "\n"
      );
    default:
      throw new Error(`Unknown framework: ${framework}`);
  }
}

export function snippetCode(
  name: ComponentName,
  props: ElementProps,
  opacity = 100,
  framework: ComponentFramework = "react"
): string {
  return exampleCode(name, "Demo", [props], framework, opacity);
}
