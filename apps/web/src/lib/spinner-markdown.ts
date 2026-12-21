import { slug as headingId } from "github-slugger";
import { getSpinner } from "@/lib/catalog";
import { documentParts, readContent } from "@/lib/content";
import { initialCustomization, snippet } from "@/lib/customization";
import { demoCode } from "@/lib/demos";
import {
  codeLanguage,
  type Framework,
  forEachFramework,
} from "@/lib/frameworks";

export interface DocumentHeading {
  id: string;
  label: string;
}

export interface SpinnerDocument {
  headings: DocumentHeading[];
  markdown: Record<Framework, string>;
}

const HEADING = /^##\s+(.+?)\s*$/gm;
const DEMO = /<Demo\s+name="([^"]+)"\s*\/>/g;

function fence(code: string, framework: Framework): string {
  return `\`\`\`${codeLanguage(framework)}\n${code}\n\`\`\``;
}

export async function getSpinnerDocument(
  slug: string
): Promise<SpinnerDocument | null> {
  const item = getSpinner(slug);
  if (!item) {
    return null;
  }

  const source = (await Promise.all(documentParts(item).map(readContent))).join(
    "\n\n"
  );

  const headings: DocumentHeading[] = [];
  for (const [, label] of source.matchAll(HEADING)) {
    const id = headingId(label);
    if (headings.some((heading) => heading.id === id)) {
      throw new Error(`Duplicate heading ID "${id}" in spinner "${slug}"`);
    }
    headings.push({ id, label });
  }

  return {
    headings,
    markdown: forEachFramework((framework) =>
      [
        `# ${item.name}`,
        item.description,
        fence(snippet(item, initialCustomization(item), framework), framework),
        source.replace(DEMO, (_, demo: string) =>
          fence(demoCode(item, demo, framework), framework)
        ),
      ].join("\n\n")
    ),
  };
}
