export const FRAMEWORKS = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Astro", value: "astro" },
  { label: "Svelte", value: "svelte" },
  { label: "HTML", value: "html" },
] as const;

export type Framework = (typeof FRAMEWORKS)[number]["value"];
export type ComponentFramework = Exclude<Framework, "html">;

export function forEachFramework<T>(
  create: (framework: Framework) => T
): Record<Framework, T> {
  return {
    react: create("react"),
    vue: create("vue"),
    astro: create("astro"),
    svelte: create("svelte"),
    html: create("html"),
  };
}

export function codeLanguage(framework: Framework) {
  return framework === "react" ? "tsx" : framework;
}
