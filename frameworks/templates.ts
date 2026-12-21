import type { SpinnerOptions } from "../src/options.ts";
import type { Drawing } from "./drawings.ts";

export type Framework = "astro" | "svelte" | "vue";

function switchLayout(
  framework: Framework,
  prop: keyof SpinnerOptions,
  variants: Drawing["variants"]
) {
  const [initial, ...alternatives] = variants;
  let body = framework === "astro" ? `(${initial.markup})` : initial.markup;
  for (const { markup, options } of alternatives) {
    const test = `props.${prop} === '${options[prop]}'`;
    switch (framework) {
      case "astro":
        body = `${test} ? (${markup}) : ${body}`;
        break;
      case "svelte":
        body = `{#if ${test}}${markup}{:else}${body}{/if}`;
        break;
      case "vue":
        body = `<template v-if="${test}">${markup}</template><template v-else>${body}</template>`;
        break;
      default:
        throw new Error(`Unknown framework ${framework}`);
    }
  }
  return framework === "astro" ? `{${body}}` : body;
}

function artwork(
  { markup, slots, layout, variants }: Drawing,
  framework: Framework
) {
  if (layout && "switchOn" in layout) {
    return switchLayout(framework, layout.switchOn, variants);
  }
  let body = markup;
  for (const { marker, attribute, expression } of slots) {
    const binding =
      framework === "vue"
        ? `:${attribute}="${expression}"`
        : `${attribute}={${expression}}`;
    body = body.replaceAll(marker, binding);
  }
  if (layout && framework === "vue") {
    return body.replace(/^<([\w-]+)/, `<$1 :key="props.${layout.key}"`);
  }
  if (layout && framework === "svelte") {
    return `{#key props.${layout.key}}${body}{/key}`;
  }
  return body;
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
  <span aria-hidden="true" class="ld2-${slug}" :style="spinnerStyle(props)">${body}</span>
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
>${body}</span>`;
}
