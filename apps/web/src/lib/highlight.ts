import { createHighlighterCoreSync } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import astro from "shiki/langs/astro.mjs";
import svelte from "shiki/langs/svelte.mjs";
import tsx from "shiki/langs/tsx.mjs";
import vue from "shiki/langs/vue.mjs";
import { codeLanguage, type Framework, forEachFramework } from "./frameworks";
import dark from "./themes/loading-dev-dark-color-theme.json";
import light from "./themes/loading-dev-light-color-theme.json";

const highlighter = createHighlighterCoreSync({
  engine: createJavaScriptRegexEngine(),
  langs: [tsx, vue, astro, svelte],
  themes: [
    { ...dark, type: "dark" },
    { ...light, type: "light" },
  ],
});

export function codeSamples(create: (framework: Framework) => string) {
  return forEachFramework((framework) => {
    const text = create(framework);
    const { tokens } = highlighter.codeToTokens(text, {
      colorsRendering: "none",
      defaultColor: "light-dark()",
      lang: codeLanguage(framework),
      themes: { dark: dark.name, light: light.name },
    });
    const lines = tokens.map((line) =>
      line.map(({ content, htmlStyle }) => [content, htmlStyle] as const)
    );
    return { lines, text };
  });
}

export type CodeSamples = ReturnType<typeof codeSamples>;
