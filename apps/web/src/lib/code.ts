import type * as Library from "loading-dev";
import type {
  OptionsFor,
  SpinnerName,
  SpinnerOptions,
  SpinnerProps,
} from "loading-dev";
import type { Framework } from "./frameworks";

type PascalCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Capitalize<Head>}${PascalCase<Tail>}`
  : Capitalize<S>;

type Slugs = { [S in SpinnerName as PascalCase<S>]: S };
export type ComponentName = keyof Slugs;

({}) satisfies Record<Exclude<ComponentName, keyof typeof Library>, never>;

export type ElementProps = SpinnerProps & SpinnerOptions;
type PropsFor<N extends ComponentName> = SpinnerProps & {
  [K in keyof SpinnerOptions]?: K extends keyof OptionsFor<Slugs[N]>
    ? SpinnerOptions[K]
    : never;
};

export interface Example<Props extends ElementProps = ElementProps> {
  css?: string;
  elements: Props[];
  opacity?: number;
}

export const DEMO_ROW = {
  display: "flex",
  alignItems: "center",
  gap: "1.5rem",
} as const;

function inlineStyle(style: Record<string, string | number>) {
  return Object.entries(style)
    .map(
      ([name, value]) =>
        `${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${value}`
    )
    .join("; ");
}

const PRINT_WIDTH = 80;

const INDENT = "  ";

export function pascalCase(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

export function componentName<S extends SpinnerName>(slug: S): PascalCase<S> {
  return pascalCase(slug) as PascalCase<S>;
}

function indent(level: number, line: string): string {
  return `${INDENT.repeat(level)}${line}`;
}

function attribute(
  name: string,
  value: number | string,
  framework: Framework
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
  framework: Framework,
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
  if (compact.length <= PRINT_WIDTH) {
    return [compact];
  }
  return [
    indent(level, `<${name}`),
    ...attrs.map((attr) => indent(level + 1, attr)),
    indent(level, "/>"),
  ];
}

function body(
  framework: Framework,
  name: ComponentName,
  { elements, opacity = 100 }: Example,
  depth: number
): string[] {
  if (elements.length === 1 && opacity === 100) {
    return element(framework, name, elements[0], depth);
  }
  const style = {
    ...(elements.length > 1 ? DEMO_ROW : {}),
    ...(opacity === 100 ? {} : { opacity: opacity / 100 }),
  };
  const wrapper =
    framework === "react"
      ? `style={{ ${Object.entries(style)
          .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
          .join(", ")} }}`
      : `style="${inlineStyle(style)}"`;
  return [
    indent(depth, `<div ${wrapper}>`),
    ...elements.flatMap((props) => element(framework, name, props, depth + 1)),
    indent(depth, "</div>"),
  ];
}

function reactReturn(name: ComponentName, example: Example) {
  const { css } = example;
  const lines = body("react", name, example, css ? 3 : 2);
  if (!css && lines.length === 1) {
    const inline = `  return ${lines[0].trimStart()};`;
    if (inline.length <= PRINT_WIDTH) {
      return [inline];
    }
  }
  const content = css
    ? [
        "    <>",
        `      <style>{${JSON.stringify(css)}}</style>`,
        ...lines,
        "    </>",
      ]
    : lines;
  return ["  return (", ...content, "  );"];
}

export function exampleCode<N extends ComponentName>(
  name: N,
  example: Example<PropsFor<NoInfer<N>>>,
  framework: Framework = "react",
  suffix = "Demo"
): string {
  const { css } = example;
  if (framework === "react") {
    return [
      `import { ${name} } from "loading-dev";`,
      "",
      `export function ${name}${suffix}() {`,
      ...reactReturn(name, example),
      "}",
    ].join("\n");
  }
  const statement = `import { ${name} } from "loading-dev/${framework}";`;
  const lines = body(framework, name, example, Number(framework === "vue"));
  switch (framework) {
    case "vue":
      return [
        "<script setup>",
        statement,
        "</script>",
        "",
        "<template>",
        ...lines,
        "</template>",
        ...(css ? ["", "<style scoped>", css, "</style>"] : []),
      ].join("\n");
    case "astro":
      return [
        "---",
        statement,
        "---",
        "",
        ...lines,
        ...(css ? ["", "<style is:global>", indent(1, css), "</style>"] : []),
      ].join("\n");
    case "svelte":
      return [
        "<script>",
        indent(1, statement),
        "</script>",
        "",
        ...lines,
        ...(css
          ? ["", "<style>", "  :global {", indent(2, css), "  }", "</style>"]
          : []),
      ].join("\n");
    default:
      throw new Error(`Unknown framework: ${framework}`);
  }
}
