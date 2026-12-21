"use client";

import CodeBlock from "@/components/code/code-block";
import { useFramework } from "@/components/code/framework-provider";
import { snippet } from "@/lib/customization";
import type { CodeSamples } from "@/lib/highlight";
import { useCustomization } from "./spinner-customization";

export default function LiveSnippet({ samples }: { samples: CodeSamples }) {
  const { customization, item } = useCustomization();
  const { framework } = useFramework();
  const code = snippet(item, customization, framework);
  const customized = code !== samples[framework].text;

  return (
    <CodeBlock
      code={code}
      event={{
        name: "Snippet Copied",
        properties: { customized, spinner: item.slug },
      }}
      samples={samples}
    />
  );
}
