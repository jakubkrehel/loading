"use client";

import CodeBlock from "@/components/code/code-block";
import { useFramework } from "@/components/code/framework-provider";
import { snippet } from "@/lib/customization";
import type { CodeSamples } from "@/lib/highlight";
import type { HtmlArtwork } from "@/lib/html";
import { useCustomization } from "./spinner-customization";

export default function LiveSnippet({
  artwork,
  samples,
}: {
  artwork: HtmlArtwork;
  samples: CodeSamples;
}) {
  const { customization, item } = useCustomization();
  const { framework } = useFramework();
  const code = snippet(item, customization, framework, artwork);

  return (
    <CodeBlock
      code={code}
      event={{
        name: "Snippet Copied",
        properties: { spinner: item.slug },
      }}
      samples={samples}
    />
  );
}
