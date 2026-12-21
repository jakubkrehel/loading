import { type ComponentType, createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Bindings } from "../src/bindings.ts";
import { type SpinnerName, STEP_VAR } from "../src/motion.ts";
import { SPINNER_OPTIONS, type SpinnerOptions } from "../src/options.ts";
import type { SpinnerProps } from "../src/types.ts";

const FRAME = /^<style[^>]*>(.*?)<\/style><span[^>]*>(.*)<\/span>$/s;

function render(
  Spinner: ComponentType<SpinnerProps & SpinnerOptions>,
  props: SpinnerOptions = {}
) {
  const html = renderToStaticMarkup(createElement(Spinner, props));
  const result = FRAME.exec(html);
  if (!result) {
    throw new Error(`Unexpected frame for ${Spinner.name}`);
  }
  return { css: result[1], html: result[2] };
}

interface Slot {
  attribute: string;
  expression: string;
  marker: string;
}

export type Artwork = (inputs: Bindings) => ReactNode;

export function drawing(
  slug: SpinnerName,
  Spinner: ComponentType<SpinnerProps>,
  artwork?: Artwork
) {
  const { css, html } = render(Spinner);
  const options = SPINNER_OPTIONS[slug] ?? [];
  const slots: Slot[] = [];
  const imports = new Set<string>();

  function bind(attribute: string, expression: string) {
    const key = `data-ld-${attribute}-${slots.length}`;
    slots.push({ attribute, expression, marker: `${key}=""` });
    return { [key]: "" };
  }

  const bindings: Bindings = {
    spin(prefix = "") {
      imports.add('import { spinClass } from "../easing.js";');
      const arg = prefix ? `, '${prefix}'` : "";
      return bind("class", `spinClass('${slug}', props.easing${arg})`);
    },
    get stroke() {
      imports.add('import { linecap } from "../cap.js";');
      return bind("stroke-linecap", "linecap(props.cap)");
    },
    get id() {
      return bind("id", "uid");
    },
    get fill() {
      return bind("fill", "'url(#' + uid + ')'");
    },
    get mask() {
      return bind("mask", "'url(#' + uid + ')'");
    },
    variant(base, prop) {
      const option = options.find((item) => item.prop === prop);
      if (!option) {
        throw new Error(`Missing ${prop} option for ${slug}`);
      }
      imports.add('import { variantClass } from "../bindings.js";');
      return bind(
        "class",
        `variantClass('${base}', props.${prop} ?? '${option.values[0]}')`
      );
    },
    block(index) {
      imports.add('import { blockStep } from "../block-layout.js";');
      return bind("style", `'${STEP_VAR}:' + blockStep(${index}, props.sweep)`);
    },
  };

  const markup = artwork ? renderToStaticMarkup(artwork(bindings)) : html;
  const doubleRow =
    slug === "steps" ? render(Spinner, { rows: "double" }).html : null;
  return {
    name: Spinner.name,
    slug,
    props: options.map(({ prop }) => prop),
    css,
    markup,
    slots,
    imports,
    doubleRow,
    hasId: slots.some(({ attribute }) => attribute === "id"),
  };
}

export type Drawing = ReturnType<typeof drawing>;
