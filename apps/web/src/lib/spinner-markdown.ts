import { slug as headingId } from "github-slugger";
import type { SpinnerItem } from "@/lib/catalog";
import { documentParts, readContent } from "@/lib/content";
import { examples } from "@/lib/demos";
import { codeLanguage, type Framework } from "@/lib/frameworks";
import artwork from "../../build/html.json";

export interface DocumentHeading {
  id: string;
  label: string;
}

const HEADING = /^##\s+(.+?)\s*$/gm;
const DEMO = /<Demo\s+name="([^"]+)"\s*\/>/g;

function fence(code: string, framework: Framework): string {
  return `\`\`\`${codeLanguage(framework)}\n${code}\n\`\`\``;
}

async function sourceFor(item: SpinnerItem) {
  return (await Promise.all(documentParts(item).map(readContent))).join("\n\n");
}

export async function spinnerHeadings(item: SpinnerItem) {
  const source = await sourceFor(item);
  const headings: DocumentHeading[] = [];
  for (const [, label] of source.matchAll(HEADING)) {
    const id = headingId(label);
    if (headings.some((heading) => heading.id === id)) {
      throw new Error(`Duplicate heading ID "${id}" in spinner "${item.slug}"`);
    }
    headings.push({ id, label });
  }

  return headings;
}

export async function spinnerMarkdown(item: SpinnerItem, framework: Framework) {
  const source = await sourceFor(item);
  const { code } = examples(item, framework, artwork[item.slug]);
  return [
    `# ${item.name}`,
    item.description,
    fence(code.preview, framework),
    source.replace(DEMO, (_, name: string) => {
      if (!code[name]) {
        throw new Error(`Missing demo "${name}" for ${item.slug}`);
      }
      return fence(code[name], framework);
    }),
  ].join("\n\n");
}
