import { readFileSync } from "node:fs";
import {
  SPINNER_MOTION,
  SPINNER_OPTIONS,
  SPINNERS,
  type SpinnerName,
} from "loading-dev";
import { describe, expect, it } from "vitest";
import { componentName } from "../code";
import { examples } from "../demos";
import { FRAMEWORKS } from "../frameworks";
import {
  getAdjacentSpinners,
  getSpinner,
  SPINNER_GROUPS,
  SPINNER_ITEMS,
  spinnerParams,
} from "./index";

const FRAMEWORK_IMPORT = {
  astro: 'from "loading-dev/astro"',
  react: 'from "loading-dev"',
  svelte: 'from "loading-dev/svelte"',
  vue: 'from "loading-dev/vue"',
} as const;

const README = readFileSync(
  new URL("../../../../../README.md", import.meta.url),
  "utf8"
);
const REGISTERED = Object.keys(SPINNERS) as SpinnerName[];

function readmeGroup(label: string): string {
  const heading = `### ${label}`;
  const start = README.indexOf(heading);

  expect(start, heading).toBeGreaterThan(-1);

  const rest = README.slice(start + heading.length);
  const next = rest.search(/\n### |\n## /);
  return next === -1 ? rest : rest.slice(0, next);
}

describe("spinner registry", () => {
  it("lists every library spinner once in the showcase catalog", () => {
    const slugs = SPINNER_ITEMS.map(({ slug }) => slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.toSorted()).toEqual([...REGISTERED].toSorted());
    expect(spinnerParams()).toEqual(slugs.map((slug) => ({ slug })));
  });

  it("gives every catalog entry usable metadata and speed bounds", () => {
    const names = new Set<string>();
    const hrefs = new Set<string>();

    for (const item of SPINNER_ITEMS) {
      const Spinner = SPINNERS[item.slug];

      expect(Spinner, item.slug).toBeTypeOf("function");
      expect(item.name.trim()).not.toBe("");
      expect(item.description.trim()).not.toBe("");
      expect(item.href).toBe(`/spinners/${item.slug}`);
      expect(item.options).toEqual(SPINNER_OPTIONS[item.slug]);
      expect(item.speed.min).toBeGreaterThan(0);
      expect(item.speed.max).toBeGreaterThan(item.speed.min);
      expect(SPINNER_MOTION[item.slug]).toBeGreaterThanOrEqual(item.speed.min);
      expect(SPINNER_MOTION[item.slug]).toBeLessThanOrEqual(item.speed.max);
      expect(getSpinner(item.slug)).toBe(item);

      names.add(item.name);
      hrefs.add(item.href);
    }

    expect(names.size).toBe(SPINNER_ITEMS.length);
    expect(hrefs.size).toBe(SPINNER_ITEMS.length);
    expect(getSpinner("not-a-spinner")).toBeUndefined();
  });

  it("keeps catalog groups aligned with the README and adjacent navigation", () => {
    expect(
      SPINNER_GROUPS.flatMap(({ items }) => items.map(({ slug }) => slug))
    ).toEqual(SPINNER_ITEMS.map(({ slug }) => slug));

    for (const { items, label } of SPINNER_GROUPS) {
      const section = readmeGroup(label);
      const listed = [...section.matchAll(/`([^`]+)`/g)].map(
        ([, name]) => name
      );

      expect(listed).toEqual(items.map(({ slug }) => componentName(slug)));
    }

    for (const [index, item] of SPINNER_ITEMS.entries()) {
      expect(getAdjacentSpinners(item.slug)).toEqual({
        next: SPINNER_ITEMS[index + 1],
        previous: SPINNER_ITEMS[index - 1],
      });
    }
  });

  it.each(SPINNER_ITEMS)(
    "$slug snippets import the matching component for every framework",
    (item) => {
      const name = componentName(item.slug);

      for (const { value } of FRAMEWORKS) {
        const { code } = examples(item, value);
        const source = FRAMEWORK_IMPORT[value];

        expect(code.preview.text).toContain(source);
        expect(code.preview.text).toContain(name);

        for (const snippet of Object.values(code)) {
          expect(snippet.text).toContain(source);
          expect(snippet.text).toContain(name);
        }
      }
    }
  );
});
