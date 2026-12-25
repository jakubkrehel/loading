import { readFile } from "node:fs/promises";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, expectTypeOf, it } from "vitest";
import * as library from "../src";

const {
  DEFAULT_BLOCKS_SWEEP,
  DEFAULT_CAP,
  DEFAULT_EASING,
  DEFAULT_RIPPLE_DIRECTION,
  DEFAULT_STEPS_ROWS,
  DEFAULT_WAVE_ORIGIN,
  SPINNER_OPTIONS,
  SPINNERS,
} = library;

const OWN_PROP_DEFAULTS = {
  cap: DEFAULT_CAP,
  direction: DEFAULT_RIPPLE_DIRECTION,
  easing: DEFAULT_EASING,
  origin: DEFAULT_WAVE_ORIGIN,
  rows: DEFAULT_STEPS_ROWS,
  sweep: DEFAULT_BLOCKS_SWEEP,
};

describe("public exports", () => {
  it("exports every registered spinner by its public name", () => {
    for (const Spinner of Object.values(SPINNERS)) {
      expect(library).toHaveProperty(Spinner.name, Spinner);
    }
  });

  it("covers every exported option default", () => {
    expectTypeOf(OWN_PROP_DEFAULTS).toEqualTypeOf<
      Required<library.SpinnerOptions>
    >();

    const exported = Object.entries(library).filter(
      ([key]) => key.startsWith("DEFAULT_") && key !== "DEFAULT_SIZE"
    );
    const tested = Object.values(OWN_PROP_DEFAULTS);

    for (const [key, value] of exported) {
      expect(tested, `add ${key} to OWN_PROP_DEFAULTS`).toContain(value);
    }

    expect(tested).toHaveLength(exported.length);
  });

  it("offers each option once and uses the public default", () => {
    const props = new Set<string>();
    for (const name of Object.keys(SPINNERS) as library.SpinnerName[]) {
      const options = SPINNER_OPTIONS[name] ?? [];

      expect(new Set(options.map(({ prop }) => prop)).size).toBe(
        options.length
      );

      for (const { prop, values } of options) {
        props.add(prop);

        expect(values[0]).toBe(OWN_PROP_DEFAULTS[prop]);
        expect(new Set(values).size).toBe(values.length);
      }
    }

    expect(props).toEqual(new Set(Object.keys(OWN_PROP_DEFAULTS)));
  });

  it("lists every spinner in the README", async () => {
    const readme = await readFile(
      new URL("../README.md", import.meta.url),
      "utf8"
    );
    for (const Spinner of Object.values(SPINNERS)) {
      expect(readme).toContain(`\`${Spinner.name}\``);
    }
  });

  it.each(Object.entries(SPINNERS))(
    "%s uses the exported defaults when its own props are omitted",
    (_name, Spinner) => {
      expect(renderToStaticMarkup(<Spinner />)).toBe(
        renderToStaticMarkup(<Spinner {...OWN_PROP_DEFAULTS} />)
      );
    }
  );
});
