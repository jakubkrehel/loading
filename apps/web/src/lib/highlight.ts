import { cache } from "react";
import { createHighlighterCoreSync } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import astro from "shiki/langs/astro.mjs";
import html from "shiki/langs/html.mjs";
import svelte from "shiki/langs/svelte.mjs";
import tsx from "shiki/langs/tsx.mjs";
import vue from "shiki/langs/vue.mjs";
import { codeLanguage, type Framework, forEachFramework } from "./frameworks";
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
const highlightedLines = cache(() => new Map<string, Line>());

export function codeSamples(create: (framework: Framework) => string) {
  const shared = highlightedLines();
  return forEachFramework((framework) => {
    const text = create(framework);
    const { tokens } = highlighter.codeToTokens(text, {
      colorsRendering: "none",
      defaultColor: "light-dark()",
      lang: codeLanguage(framework),
      themes: { dark: dark.name, light: light.name },
    });
    return tokens.map((line) => {
      const parts = line.map(
        ({ content, htmlStyle }) => [content, htmlStyle] as const
      );
      const key = JSON.stringify(parts);
      const match = shared.get(key);
      if (match) {
        return match;
      }
      shared.set(key, parts);
      return parts;
    });
  });
}

export type CodeSamples = ReturnType<typeof codeSamples>;
