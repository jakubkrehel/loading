export const FRAMEWORKS = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Astro", value: "astro" },
  { label: "Svelte", value: "svelte" },
  { label: "HTML", value: "html" },
] as const;

export type Framework = (typeof FRAMEWORKS)[number]["value"];
export type ComponentFramework = Exclude<Framework, "html">;

export function findFramework(value: string) {
  return FRAMEWORKS.find((option) => option.value === value)?.value;
}

export function codeLanguage(framework: Framework) {
  return framework === "react" ? "tsx" : framework;
}
