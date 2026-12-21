import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { SPINNERS, SpinnerName, SpinnerProps } from "../src/index.ts";

type Catalog = typeof SPINNERS;
type Options<S extends SpinnerName> = Omit<
  Parameters<Catalog[S]>[0],
  keyof SpinnerProps
>;

type Controls = {
  [S in SpinnerName as keyof Options<S> extends never ? never : S]: {
    [K in keyof Options<S>]-?: {
      type: string;
      values: readonly NonNullable<Options<S>[K]>[];
    };
  };
};

const cap = { type: "Cap", values: ["flat", "round"] } as const;
const easing = {
  type: "Easing",
  values: ["linear", "ease-in-out", "stacked"],
} as const;

export const controls: Controls = {
  arc: { cap, easing },
  atom: { easing },
  blocks: {
    sweep: { type: "BlocksSweep", values: ["columns", "diagonal", "rows"] },
  },
  cascade: { cap },
  clock: { easing },
  comet: { easing },
  dual: { cap, easing },
  loop: { cap, easing },
  orbit: { easing },
  radar: { easing },
  ring: { cap, easing },
  ripple: { direction: { type: "RippleDirection", values: ["in", "out"] } },
  snake: { cap, easing },
  steps: { rows: { type: "StepsRows", values: ["double", "single"] } },
  trace: { cap, easing },
  wave: { origin: { type: "WaveOrigin", values: ["bottom", "center"] } },
};

interface Variant {
  condition: string;
  html: string;
}

export interface Drawing {
  bindings: Map<number, string>;
  css: string;
  html: string;
  name: string;
  options: [key: string, type: string][];
  slug: string;
  variants: Variant[];
}

const FRAME = /^<style[^>]*>(.*?)<\/style><span[^>]*>(.*)<\/span>$/s;
export const ATTRIBUTE = / (class|stroke-linecap|style)="([^"]*)"/g;

function render(Spinner: Catalog[SpinnerName], props: SpinnerProps) {
  const html = renderToStaticMarkup(createElement(Spinner, props));
  const result = FRAME.exec(html);
  if (!result) {
    throw new Error(`Unexpected frame for ${Spinner.name}`);
  }
  const [, css, body] = result;
  return {
    attributes: [...body.matchAll(ATTRIBUTE)],
    css,
    html: body,
    structure: body.replaceAll(ATTRIBUTE, " $1"),
  };
}

export function drawing(
  slug: SpinnerName,
  Spinner: Catalog[SpinnerName]
): Drawing {
  const options = Object.entries(controls[slug as keyof Controls] ?? {});
  const base = render(Spinner, {});
  const bindings = new Map<number, string>();
  const variants: Variant[] = [];

  for (const [key, { values }] of options) {
    for (const value of values) {
      const state = render(Spinner, { [key]: value });
      if (state.css !== base.css) {
        throw new Error(
          `${slug} needs a separate stylesheet for ${key}=${value}`
        );
      }
      const condition = `props.${key} === '${value}'`;
      if (state.structure !== base.structure) {
        if (options.length > 1) {
          throw new Error(`Overlapping structural options in ${slug}`);
        }
        variants.push({ condition, html: state.html });
        continue;
      }
      for (const [index, attribute] of state.attributes.entries()) {
        const original = base.attributes[index];
        if (attribute[2] !== original[2]) {
          const fallback = bindings.get(original.index) ?? `'${original[2]}'`;
          bindings.set(
            original.index,
            `${condition} ? '${attribute[2]}' : ${fallback}`
          );
        }
      }
    }
  }
  return {
    bindings,
    css: base.css,
    html: base.html,
    name: Spinner.name,
    options: options.map(([key, { type }]) => [key, type]),
    slug,
    variants,
  };
}
