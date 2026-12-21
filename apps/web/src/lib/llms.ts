import { markdownHref, SPINNER_ITEMS } from "@/lib/catalog";
import { componentName } from "@/lib/code";
import { DOMAIN, SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

const INTRO = `\`\`\`sh
npm install loading-dev
\`\`\`

\`\`\`tsx
import { Arc } from "loading-dev";

<Arc size={16} />
\`\`\`

All indicators support \`size\`, \`color\` and \`duration\`. Some also expose additional controls like \`easing\`, \`cap\` or spinner-specific props.

The library exposes \`playState\` and you can customize any indicator with your own styles.

The spinners respect reduced motion out of the box.

Use the import for your framework. Each indicator brings its own styles.

- React 19+ uses \`loading-dev\` and \`className\`.
- Vue 3.5+ uses \`loading-dev/vue\`. Bind numbers with \`:\`, as in \`<Arc :size="16" />\`.
- Astro 5+ uses \`loading-dev/astro\`. No client directive is needed.
- Svelte 5.20+ uses \`loading-dev/svelte\`.

Vue, Astro and Svelte all use \`class\`. Append \`/vue\`, \`/astro\` or \`/svelte\` to an indicator’s Markdown link for examples in that framework.

For plain HTML, append \`/html\` to an indicator’s Markdown link. Paste the markup and the included \`<style>\` into the HTML source. No installation or JavaScript required.`;

function spinnerLine(item: (typeof SPINNER_ITEMS)[number]): string {
  return `- [${item.name}](${DOMAIN}${markdownHref(item.slug)}): ${item.description} Import as \`${componentName(item.slug)}\`.`;
}

export function siteMarkdown(): string {
  const body = [
    `# ${SITE_NAME}`,
    `> ${SITE_DESCRIPTION}`,
    INTRO,
    "## Spinners",
    SPINNER_ITEMS.map(spinnerLine).join("\n"),
    "## Optional",
    [
      "- [GitHub](https://github.com/jakubkrehel/loading): Source and issues.",
      "- [npm](https://www.npmjs.com/package/loading-dev): The package itself.",
    ].join("\n"),
  ].join("\n\n");

  return `${body}\n`;
}

export const SKILL_NAME = "loading-dev";

export const SKILL_DESCRIPTION =
  "Add loading spinners to React, Vue, Astro, Svelte or plain HTML with loading-dev. Use when the user wants a spinner, loading indicator or busy state.";

export const SKILL_PATH = `/.well-known/agent-skills/${SKILL_NAME}/SKILL.md`;

export function skillMarkdown(): string {
  return `---\nname: ${SKILL_NAME}\ndescription: ${SKILL_DESCRIPTION}\n---\n\n${siteMarkdown()}`;
}
