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

type Part =
  | string
  | {
      kind: "keyword" | "name" | "number" | "string" | "tag";
      text: string;
    };

type Line = Part[];

export interface Snippet {
  lines: Line[];
  text: string;
}

export interface Example<Props extends ElementProps = ElementProps> {
  css?: Line;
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

const keyword = (text: string): Part => ({ kind: "keyword", text });
const identifier = (text: string): Part => ({ kind: "name", text });
const tag = (text: string): Part => ({ kind: "tag", text });
const quoted = (text: string): Part => ({
  kind: "string",
  text: JSON.stringify(text),
});
const numeric = (value: number): Part => ({
  kind: "number",
  text: String(value),
});

export function opacityRule(className: string, value: number): Line {
  return [
    ".",
    identifier(className),
    " { ",
    tag("opacity"),
    ": ",
    numeric(value),
    "; }",
  ];
}

export function lineText(line: Line) {
  return line
    .map((part) => (typeof part === "string" ? part : part.text))
    .join("");
}

function indent(level: number, ...parts: Line): Line {
  return [INDENT.repeat(level), ...parts];
}

function openTag(name: string, attr?: string): Line {
  return attr
    ? ["<", tag(name), " ", identifier(attr), ">"]
    : ["<", tag(name), ">"];
}

function closeTag(name: string): Line {
  return ["</", tag(name), ">"];
}

function attribute(
  name: string,
  value: number | string,
  framework: Framework
): Line {
  if (framework === "vue" && typeof value === "number") {
    return [":", identifier(name), '="', numeric(value), '"'];
  }
  let key = name;
  if (key === "className" && framework !== "react") {
    key = "class";
  } else if (key === "playState" && framework === "vue") {
    key = "play-state";
  }
  const assignment = framework === "react" ? keyword("=") : "=";
  const literal =
    typeof value === "string" ? [quoted(value)] : ["{", numeric(value), "}"];
  return [identifier(key), assignment, ...literal];
}

function element(
  framework: Framework,
  name: ComponentName,
  props: ElementProps,
  level: number
): Line[] {
  const attrs = Object.entries(props)
    .filter(
      (entry): entry is [string, number | string] => entry[1] !== undefined
    )
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => attribute(key, value, framework));
  const start = indent(level, "<", tag(name));
  const compact = [...start, ...attrs.flatMap((attr) => [" ", ...attr]), " />"];
  if (lineText(compact).length <= PRINT_WIDTH) {
    return [compact];
  }
  return [
    start,
    ...attrs.map((attr) => indent(level + 1, ...attr)),
    indent(level, "/>"),
  ];
}

function wrapperStyle(
  framework: Framework,
  style: Record<string, string | number>
): Line {
  if (framework !== "react") {
    return [identifier("style"), "=", quoted(inlineStyle(style))];
  }
  const properties = Object.entries(style).flatMap(([key, value], index) => [
    index ? ", " : "",
    identifier(key),
    ": ",
    typeof value === "string" ? quoted(value) : numeric(value),
  ]);
  return [identifier("style"), keyword("="), "{{ ", ...properties, " }}"];
}

function body(
  framework: Framework,
  name: ComponentName,
  { elements, opacity = 100 }: Example,
  depth: number
): Line[] {
  if (elements.length === 1 && opacity === 100) {
    return element(framework, name, elements[0], depth);
  }
  const style = {
    ...(elements.length > 1 ? DEMO_ROW : {}),
    ...(opacity === 100 ? {} : { opacity: opacity / 100 }),
  };
  return [
    indent(depth, "<", tag("div"), " ", ...wrapperStyle(framework, style), ">"),
    ...elements.flatMap((props) => element(framework, name, props, depth + 1)),
    indent(depth, ...closeTag("div")),
  ];
}

function reactReturn(name: ComponentName, example: Example): Line[] {
  const { css } = example;
  const lines = body("react", name, example, css ? 3 : 2);
  if (!css && lines.length === 1) {
    const inline = indent(1, keyword("return"), " ", ...lines[0].slice(1), ";");
    if (lineText(inline).length <= PRINT_WIDTH) {
      return [inline];
    }
  }
  const content = css
    ? [
        indent(2, "<>"),
        indent(
          3,
          ...openTag("style"),
          "{",
          quoted(lineText(css)),
          "}",
          ...closeTag("style")
        ),
        ...lines,
        indent(2, "</>"),
      ]
    : lines;
  return [indent(1, keyword("return"), " ("), ...content, indent(1, ");")];
}

function styleBlock(
  framework: Exclude<Framework, "react">,
  css?: Line
): Line[] {
  if (!css) {
    return [];
  }
  const end = closeTag("style");
  switch (framework) {
    case "vue":
      return [[], openTag("style", "scoped"), css, end];
    case "astro":
      return [[], openTag("style", "is:global"), indent(1, ...css), end];
    case "svelte":
      return [
        [],
        openTag("style"),
        indent(1, ":global {"),
        indent(2, ...css),
        indent(1, "}"),
        end,
      ];
    default:
      throw new Error(`Unknown framework: ${framework}`);
  }
}

function exampleLines(
  name: ComponentName,
  example: Example,
  framework: Framework,
  suffix: string
): Line[] {
  const { css } = example;
  const moduleName =
    framework === "react" ? "loading-dev" : `loading-dev/${framework}`;
  const statement: Line = [
    keyword("import"),
    " { ",
    identifier(name),
    " } ",
    keyword("from"),
    " ",
    quoted(moduleName),
    ";",
  ];
  if (framework === "react") {
    return [
      statement,
      [],
      [
        keyword("export"),
        " ",
        keyword("function"),
        " ",
        identifier(name + suffix),
        "() {",
      ],
      ...reactReturn(name, example),
      ["}"],
    ];
  }
  const lines = body(framework, name, example, Number(framework === "vue"));
  const styles = styleBlock(framework, css);
  switch (framework) {
    case "vue":
      return [
        openTag("script", "setup"),
        statement,
        closeTag("script"),
        [],
        openTag("template"),
        ...lines,
        closeTag("template"),
        ...styles,
      ];
    case "astro":
      return [["---"], statement, ["---"], [], ...lines, ...styles];
    case "svelte":
      return [
        openTag("script"),
        indent(1, ...statement),
        closeTag("script"),
        [],
        ...lines,
        ...styles,
      ];
    default:
      throw new Error(`Unknown framework: ${framework}`);
  }
}

export function exampleCode<N extends ComponentName>(
  name: N,
  example: Example<PropsFor<NoInfer<N>>>,
  framework: Framework = "react",
  suffix = "Demo"
): Snippet {
  const lines = exampleLines(name, example, framework, suffix);
  return { lines, text: lines.map(lineText).join("\n") };
}
