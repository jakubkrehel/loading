import { type ComponentType, createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Bindings, Marker } from "../src/bindings.ts";
import { type SpinnerName, STEP_VAR } from "../src/motion.ts";
import {
  SPINNER_OPTIONS,
  type SpinnerOption,
  type SpinnerOptions,
} from "../src/options.ts";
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
  prop?: keyof SpinnerOptions;
}

export type Artwork = (inputs: Bindings) => ReactNode;
type Layout = { switchOn: keyof SpinnerOptions } | { key: "size" };
export type Rendering = Artwork | Layout | "static";

function bindArtwork(slug: SpinnerName, artwork: Artwork) {
  const options = SPINNER_OPTIONS[slug] ?? [];
  const slots: Slot[] = [];
  const imports = new Set<string>();

  function bind<A extends string>(
    attribute: A,
    expression: string,
    prop?: keyof SpinnerOptions
  ) {
    const key = `data-ld-${attribute}`;
    const value = String(slots.length);
    slots.push({ attribute, expression, marker: `${key}="${value}"`, prop });
    return { [key]: value } as Marker<A>;
  }

  const bindings: Bindings = {
    spin(prefix = "") {
      imports.add('import { spinClass } from "../easing.js";');
      const arg = prefix ? `, '${prefix}'` : "";
      return bind(
        "class",
        `spinClass('${slug}', props.easing${arg})`,
        "easing"
      );
    },
    get stroke() {
      imports.add('import { linecap } from "../cap.js";');
      return bind("stroke-linecap", "linecap(props.cap)", "cap");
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
        `variantClass('${base}', props.${prop} ?? '${option.values[0]}')`,
        prop
      );
    },
    block(index) {
      imports.add('import { blockStep } from "../block-layout.js";');
      return bind(
        "style",
        `'${STEP_VAR}:' + blockStep(${index}, props.sweep)`,
        "sweep"
      );
    },
  };

  const markup = renderToStaticMarkup(artwork(bindings));
  for (const slot of slots) {
    if (slot.prop && !options.some(({ prop }) => prop === slot.prop)) {
      throw new Error(`Unexpected ${slot.prop} binding for ${slug}`);
    }
    if (!markup.includes(slot.marker)) {
      throw new Error(`Unused ${slot.attribute} binding in ${slug}`);
    }
  }
  return { markup, slots, imports };
}

function combinations(options: readonly SpinnerOption[]) {
  let result: SpinnerOptions[] = [{}];
  for (const { prop, values } of options) {
    result = result.flatMap((attributes) =>
      values.map((value) => ({ ...attributes, [prop]: value }))
    );
  }
  return result;
}

export function drawing(
  slug: SpinnerName,
  Spinner: ComponentType<SpinnerProps>,
  rendering: Rendering
) {
  const { css, html } = render(Spinner);
  const options = SPINNER_OPTIONS[slug] ?? [];
  const props = options.map(({ prop }) => prop);
  const { markup, slots, imports } =
    typeof rendering === "function"
      ? bindArtwork(slug, rendering)
      : { markup: html, slots: [], imports: new Set<string>() };
  const layout = typeof rendering === "object" ? rendering : null;
  const boundProps = new Set(slots.map((slot) => slot.prop));
  if (layout && "switchOn" in layout) {
    boundProps.add(layout.switchOn);
  }
  for (const prop of props) {
    if (!boundProps.has(prop)) {
      throw new Error(`Missing ${prop} binding for ${slug}`);
    }
  }
  const hasId = /\sid="/.test(html);
  const attributes = new Set(slots.map((slot) => slot.attribute));
  if (hasId !== attributes.has("id")) {
    throw new Error(`Missing or unexpected SVG id binding for ${slug}`);
  }
  for (const reference of ["fill", "mask"]) {
    if (html.includes(`${reference}="url(#`) !== attributes.has(reference)) {
      throw new Error(
        `Missing or unexpected SVG ${reference} binding for ${slug}`
      );
    }
  }

  const variants = combinations(options).map((selection, index) => ({
    options: selection,
    markup: index === 0 ? html : render(Spinner, selection).html,
  }));
  return {
    name: Spinner.name,
    slug,
    props,
    css,
    markup,
    slots,
    imports,
    layout,
    variants,
    hasId,
  };
}

export type Drawing = ReturnType<typeof drawing>;

function formatMarkup(html: string) {
  const lines: string[] = [];
  let depth = 0;
  let empty = false;
  for (const tag of html.split(/(?<=>)(?=<)/)) {
    if (tag.startsWith("</")) {
      depth--;
      if (empty) {
        lines[lines.length - 1] += tag;
      } else {
        lines.push("  ".repeat(depth) + tag);
      }
      empty = false;
      continue;
    }

    const pad = "  ".repeat(depth);
    if (pad.length + tag.length > 72) {
      const [name, ...attributes] = tag.slice(0, -1).split(/ (?=[\w:-]+=)/);
      lines.push(
        pad + name,
        ...attributes.map((attr) => `${pad}  ${attr}`),
        `${pad}>`
      );
    } else {
      lines.push(pad + tag);
    }
    empty = true;
    depth++;
  }
  return lines.join("\n");
}

export function htmlArtwork({ slug, css, hasId, variants }: Drawing) {
  return {
    css: css
      .trim()
      .replace(/[ \t]+$/gm, "")
      .replace(/\n{3,}/g, "\n\n"),
    isolated: hasId,
    slug,
    variants: variants.map(({ options, markup }) => ({
      options,
      markup: formatMarkup(markup),
    })),
  };
}
