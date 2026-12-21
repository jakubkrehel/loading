import { spinnerStyle } from "../../../../src/style";
import type { ElementProps } from "./code";

export interface HtmlArtwork {
  css: string;
  isolated: boolean;
  slug: string;
  variants: { markup: string; options: Record<string, string> }[];
}

function indent(text: string, level = 1) {
  return text.replace(/^./gm, `${"  ".repeat(level)}$&`);
}

function attribute(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

function matchesOptions(
  props: Record<string, unknown>,
  options: Record<string, string>
) {
  return Object.entries(options).every(
    ([name, value]) => props[name] === undefined || props[name] === value
  );
}

export function htmlExample(
  artwork: HtmlArtwork,
  elements: ElementProps[],
  opacity = 100
) {
  const base = `ld2-${artwork.slug}`;
  const classDemo = elements.some(
    ({ className }) => className === "opacity-40"
  );
  const extra = classDemo ? `\n.${base}.opacity-40 { opacity: 0.4; }` : "";
  const style = `<style>\n${indent(artwork.css + extra)}\n</style>`;

  function indicator(props: ElementProps) {
    const variant = artwork.variants.find(({ options }) =>
      matchesOptions(props, options)
    );
    if (!variant) {
      throw new Error(`Missing HTML variant for ${artwork.slug}`);
    }

    const classes = props.className ? `${base} ${props.className}` : base;
    const variables = Object.entries({
      ...spinnerStyle(props),
      ...(opacity === 100 ? {} : { opacity: opacity / 100 }),
    })
      .map(([name, value]) => `${name}: ${value}`)
      .join("; ");
    const markup = `<span
  aria-hidden="true"
  class="${attribute(classes)}"
  style="${attribute(variables)}"
>
${indent(variant.markup)}
</span>`;
    if (!artwork.isolated) {
      return markup;
    }
    return `<span style="display: contents">
  <template shadowrootmode="open">
${indent(`${markup}\n\n${style}`, 2)}
  </template>
</span>`;
  }

  const indicators = elements.map(indicator).join("\n");
  const markup =
    elements.length === 1
      ? indicators
      : `<div style="display: flex; align-items: center; gap: 1.5rem">\n${indent(indicators)}\n</div>`;
  return artwork.isolated ? markup : `${markup}\n\n${style}`;
}
