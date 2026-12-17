import { readdirSync, readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import * as library from "../src";

const { SPINNERS } = library;

const ROOT = new URL("../", import.meta.url);

function read(path: string): string {
  return readFileSync(new URL(path, ROOT), "utf8");
}

function list(path: string): string[] {
  return readdirSync(new URL(path, ROOT)).sort();
}

const NAMES = Object.keys(SPINNERS).sort();

const HELPERS: [pattern: RegExp, helper: string][] = [
  [/<style/, "SpinnerStyle from frame.tsx"],
  [/aria-hidden/, "spinnerRoot() from frame.tsx"],
  [/(?<![\w-])animation:/, "animation() from motion.ts"],
  [/\d(?:ms|s)\b/, "duration() from motion.ts"],
  [/--ld-(?:size|duration|play-state|step)/, "SIZE, duration() and step()"],
  [/\b20px\b/, "SIZE or DEFAULT_SIZE from motion.ts"],
  [/nth-(?:child|of-type)/, "stagger() from motion.ts with step()"],
  [/CSSProperties/, "cssVars() from frame.tsx"],
  [/\.css["']/, "the inline stylesheet in SpinnerStyle"],
];

describe("library source", () => {
  it("holds one .tsx file per registered spinner, plus the frame", () => {
    const files = list("src/")
      .filter((file) => !file.endsWith(".ts"))
      .map((file) => file.replace(/\.tsx$/, ""))
      .sort();

    expect(files).toEqual([...NAMES, "frame"].sort());
  });

  it.each(NAMES)("%s is built from the shared helpers", (name) => {
    const source = read(`src/${name}.tsx`);

    for (const [pattern, helper] of HELPERS) {
      expect(
        pattern.test(source),
        `src/${name}.tsx writes ${pattern} by hand: use ${helper}`
      ).toBe(false);
    }
  });

  it.each(Object.entries(SPINNERS))(
    "%s keeps its class names and keyframes under its own ld2- key",
    (name, Spinner) => {
      const html = renderToStaticMarkup(<Spinner />);
      const css = html.slice(html.indexOf(">") + 1, html.indexOf("</style>"));
      const own = new RegExp(`^ld2-${name}(?:-|$)`);

      const classes = [...html.matchAll(/class="([^"]+)"/g)].flatMap(
        ([, value]) => value.split(" ")
      );
      const selectors = [...css.matchAll(/\.(-?[a-z_][\w-]*)/gi)].map(
        ([, value]) => value
      );
      const keyframes = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map(
        ([, value]) => value
      );

      for (const value of [...classes, ...selectors, ...keyframes]) {
        expect(value).toMatch(own);
      }
    }
  );
});

describe("workspace", () => {
  it("keeps the consumer example outside the workspace", () => {
    const globs = [
      ...read("pnpm-workspace.yaml")
        .split("\nallowBuilds")[0]
        .matchAll(/-\s*"([^"]+)"/g),
    ].map(([, glob]) => glob);

    expect(globs).toEqual([".", "apps/*"]);
    expect(list("examples/consumer/")).toContain("package-lock.json");
    expect(
      JSON.parse(read("examples/consumer/package.json")).dependencies[
        "loading-dev"
      ]
    ).not.toMatch(/^workspace:/);
  });

  it("builds the showcase from local source", () => {
    expect(
      JSON.parse(read("apps/web/package.json")).dependencies["loading-dev"]
    ).toBe("workspace:*");
  });

  it.each(["apps/web/AGENTS.md", "examples/consumer/AGENTS.md"])(
    "%s holds only the block next dev manages",
    (path) => {
      expect(read(path)).toMatch(
        /^<!-- BEGIN:nextjs-agent-rules -->[\s\S]*<!-- END:nextjs-agent-rules -->\s*$/
      );
    }
  );
});

describe("showcase content", () => {
  const catalog = read("apps/web/src/lib/catalog/index.ts");

  it("shares one document across every spinner", () => {
    expect(list("apps/web/src/content/spinners/")).toEqual(["_shared.mdx"]);
  });

  it("documents each option once, in a file named for its prop", () => {
    const props = [...catalog.matchAll(/\bprop:\s*"([^"]+)"/g)].map(
      ([, prop]) => `${prop}.mdx`
    );

    const files = [...new Set(props)].sort();
    expect(list("apps/web/src/content/options/")).toEqual(files);

    for (const file of files) {
      const source = read(`apps/web/src/content/options/${file}`);
      expect(source.match(/^## /gm)).toHaveLength(1);
      expect(source).toContain(`<Demo name="${file.replace(".mdx", "")}" />`);
    }
  });

  it("takes every option default from the library", () => {
    const defaults = [...catalog.matchAll(/\bdefaultValue:\s*([^,\n]+)/g)].map(
      ([, value]) => value
    );

    for (const value of defaults) {
      expect(value).toMatch(/^DEFAULT_[A-Z_]+$/);
      expect(library).toHaveProperty(value);
    }
  });

  it("generates code samples instead of fencing them", () => {
    for (const folder of ["spinners", "options"]) {
      for (const file of list(`apps/web/src/content/${folder}/`)) {
        expect(read(`apps/web/src/content/${folder}/${file}`)).not.toContain(
          "```"
        );
      }
    }
  });
});
