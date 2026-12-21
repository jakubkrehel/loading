import { createHighlighterCoreSync } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import astro from "shiki/langs/astro.mjs";
import html from "shiki/langs/html.mjs";
import svelte from "shiki/langs/svelte.mjs";
import tsx from "shiki/langs/tsx.mjs";
import vue from "shiki/langs/vue.mjs";
import artwork from "../../build/html.json";
import type { SpinnerItem } from "./catalog";
import { examples } from "./demos";
import { codeLanguage, type Framework } from "./frameworks";
import dark from "./themes/loading-dev-dark-color-theme.json";
import light from "./themes/loading-dev-light-color-theme.json";

const highlighter = createHighlighterCoreSync({
  engine: createJavaScriptRegexEngine(),
  langs: [tsx, vue, astro, svelte, html],
  themes: [
    { ...dark, type: "dark" },
    { ...light, type: "light" },
  ],
});

type Line = (readonly [string, Record<string, string> | undefined])[];
export type Highlights = Record<string, Line>;

export function highlight(item: SpinnerItem, framework: Framework): Highlights {
  const lines: Highlights = {};
  const { code } = examples(item, framework, artwork[item.slug]);
  for (const text of Object.values(code)) {
    const { tokens } = highlighter.codeToTokens(text, {
      colorsRendering: "none",
      defaultColor: "light-dark()",
      lang: codeLanguage(framework),
      themes: { dark: dark.name, light: light.name },
    });
    for (const line of tokens) {
      const source = line.map(({ content }) => content).join("");
      if (source && !Object.hasOwn(lines, source)) {
        lines[source] = line.map(({ content, htmlStyle }) => [
          content,
          htmlStyle,
        ]);
      }
    }
  }
  return lines;
}
