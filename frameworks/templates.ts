import type { Drawing } from "./drawings.ts";

export type Framework = "astro" | "svelte" | "vue";

function artwork({ markup, slots, doubleRow }: Drawing, framework: Framework) {
  let body = markup;
  for (const { marker, attribute, expression } of slots) {
    const binding =
      framework === "vue"
        ? `:${attribute}="${expression}"`
        : `${attribute}={${expression}}`;
    body = body.replaceAll(marker, binding);
  }
  if (!doubleRow) {
    return body;
  }
  const test = "props.rows === 'double'";
  switch (framework) {
    case "vue":
      return `<template v-if="${test}">${doubleRow}</template><template v-else>${body}</template>`;
    case "astro":
      return `{${test} ? (${doubleRow}) : (${body})}`;
    case "svelte":
      return `{#if ${test}}${doubleRow}{:else}${body}{/if}`;
    default:
      throw new Error(`Unknown framework ${framework}`);
  }
}

export function component(drawing: Drawing, framework: Framework) {
  const { name, slug, hasId } = drawing;
  const props = ["size", "color", "duration", "playState", ...drawing.props];
  const imports = `import "../styles/${slug}.css";
import { spinnerStyle } from "../style.js";
${[...drawing.imports].join("\n")}`;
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
