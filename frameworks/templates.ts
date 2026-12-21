import { ATTRIBUTE, type Drawing } from "./drawings.ts";

export type Framework = "astro" | "svelte" | "vue";

const ID = / id="([^"]+)"/;
const REFERENCE = / (fill|mask)="url\(#([^)]+)\)"/;

function bindInstanceId(html: string, framework: Framework) {
  const match = ID.exec(html);
  if (!match) {
    return html;
  }
  if (REFERENCE.exec(html)?.[2] !== match[1]) {
    throw new Error(`Unrecognized SVG reference in ${html}`);
  }
  const vue = framework === "vue";
  return html
    .replace(ID, vue ? ' :id="uid"' : " id={uid}")
    .replace(
      REFERENCE,
      vue ? ` :$1="'url(#' + uid + ')'"` : ` $1={'url(#' + uid + ')'}`
    );
}

function artwork({ bindings, html, variants }: Drawing, framework: Framework) {
  const markup = html.replaceAll(ATTRIBUTE, (original, name, _, index) => {
    const expression = bindings.get(index);
    if (!expression) {
      return original;
    }
    return framework === "vue"
      ? ` :${name}="${expression}"`
      : ` ${name}={${expression}}`;
  });
  if (variants.length === 0) {
    return bindInstanceId(markup, framework);
  }
  const branches = [...variants, { condition: "", html: markup }];
  const parts = branches.map(({ condition, html: branch }, index) => {
    const body = bindInstanceId(branch, framework);
    if (framework === "vue") {
      const directive = index === 0 ? "v-if" : "v-else-if";
      const test = condition ? `${directive}="${condition}"` : "v-else";
      return `<template ${test}>${body}</template>`;
    }
    if (framework === "astro") {
      return condition ? `${condition} ? (${body}) : ` : `(${body})`;
    }
    const test = condition ? `if ${condition}` : "";
    return `{${index === 0 ? "#" : ":else "}${test}}${body}`;
  });
  const result = parts.join("");
  if (framework === "astro") {
    return `{${result}}`;
  }
  return framework === "svelte" ? `${result}{/if}` : result;
}

export function component(drawing: Drawing, framework: Framework) {
  const { name, slug, options } = drawing;
  const props = [
    "size",
    "color",
    "duration",
    "playState",
    ...options.map(([key]) => key),
  ];
  const imports = `import "../styles/${slug}.css";
import { spinnerStyle } from "../style.js";`;
  const hasId = ID.test(drawing.html);
  const body = artwork(drawing, framework);

  if (framework === "vue") {
    return `<script setup>
${imports}
${hasId ? 'import { useId } from "vue";\nconst uid = useId();' : ""}
const props = defineProps(${JSON.stringify(props)});
</script>
<template>
  <span aria-hidden="true" class="ld2-${slug}" :style="spinnerStyle(props)"${slug === "leap" ? ' :key="props.size"' : ""}>${body}</span>
</template>`;
  }

  if (framework === "astro") {
    return `---
${imports}
import type { ${name}Props as Props } from "./index.d.ts";
const props: Props = Astro.props;
const { class: className, ${props.join(", ")}, ...attrs } = props;
${hasId ? 'const uid = "ld2-" + crypto.randomUUID();' : ""}
---
<span {...attrs} aria-hidden="true" class:list={["ld2-${slug}", className]} style={spinnerStyle(props)}>${body}</span>`;
  }

  return `<script>
${imports}
let props = $props();
${hasId ? "const uid = $props.id();" : ""}
const style = $derived(spinnerStyle(props));
</script>
<span aria-hidden="true" class={["ld2-${slug}", props.class]}
  style:--ld-size={style["--ld-size"]}
  style:color={style.color}
  style:--ld-duration={style["--ld-duration"]}
  style:--ld-play-state={style["--ld-play-state"]}
>${slug === "leap" ? `{#key props.size}${body}{/key}` : body}</span>`;
}
