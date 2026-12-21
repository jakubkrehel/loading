import { renderToStaticMarkup } from "react-dom/server";
import type { Bindings, Marker } from "../src/bindings.ts";
import type { SpinnerDrawing } from "../src/frame.tsx";
import { type SpinnerName, STEP_VAR } from "../src/motion.ts";
import { SPINNER_OPTIONS, type SpinnerOptions } from "../src/options.ts";
import type { SpinnerProps } from "../src/types.ts";

interface Slot {
  attribute: string;
  expression: string;
  marker: string;
  prop?: keyof SpinnerOptions;
}

export interface Source
  extends SpinnerDrawing<[Bindings & SpinnerProps & SpinnerOptions]> {
  layout?: { switchOn: keyof SpinnerOptions } | { key: "size" };
}

function bindArtwork(
  { name: slug, artwork, layout }: Source,
  values: SpinnerOptions = {}
) {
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

  const bindings: Bindings & SpinnerOptions = {
    ...values,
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
  if (layout && "switchOn" in layout && slots.length > 0) {
    throw new Error(`Layout alternatives must be static for ${slug}`);
  }
  for (const slot of slots) {
    if (slot.prop && !options.some(({ prop }) => prop === slot.prop)) {
      throw new Error(`Unexpected ${slot.prop} binding for ${slug}`);
    }
    if (!markup.includes(slot.marker)) {
      throw new Error(`Unused ${slot.attribute} binding in ${slug}`);
    }
  }
  const hasId = validateSvg(slug, markup, slots);
  if (!markup.includes(`class="ld2-${slug}-drawing"`)) {
    throw new Error(`Unexpected artwork for ${slug}`);
  }
  return { markup, slots, imports, hasId };
}

function validateSvg(slug: SpinnerName, markup: string, slots: Slot[]) {
  if (/\s(?:id="|(?:mask|fill)="url\(#)/.test(markup)) {
    throw new Error(`Unbound SVG reference for ${slug}`);
  }
  const ids = markup.match(/\sdata-ld-id="/g)?.length ?? 0;
  if (ids > 1) {
    throw new Error(`Multiple SVG ids for ${slug}`);
  }
  const referenced = slots.some(
    ({ attribute }) => attribute === "fill" || attribute === "mask"
  );
  if ((ids === 1) !== referenced) {
    throw new Error(`Unpaired SVG id and reference for ${slug}`);
  }
  return referenced;
}

export function drawing(slug: SpinnerName, name: string, source: Source) {
  if (source.name !== slug) {
    throw new Error(`Expected ${slug} drawing, received ${source.name}`);
  }
  const { css, layout } = source;
  const options = SPINNER_OPTIONS[slug] ?? [];
  const props = options.map(({ prop }) => prop);
  const bound = bindArtwork(source);
  const boundProps = new Set(bound.slots.map((slot) => slot.prop));
  const alternatives = [];
  if (layout && "switchOn" in layout) {
    const option = options.find(({ prop }) => prop === layout.switchOn);
    if (!option) {
      throw new Error(`Missing ${layout.switchOn} option for ${slug}`);
    }
    boundProps.add(option.prop);
    for (const value of option.values.slice(1)) {
      const variant = bindArtwork(source, { [option.prop]: value });
      alternatives.push({ markup: variant.markup, value });
    }
  }
  for (const prop of props) {
    if (!boundProps.has(prop)) {
      throw new Error(`Missing ${prop} binding for ${slug}`);
    }
  }
  return { name, slug, props, css, layout, alternatives, ...bound };
}

export type Drawing = ReturnType<typeof drawing>;
