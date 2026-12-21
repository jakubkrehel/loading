"use client";

import CodeBlock from "@/components/code/code-block";
import { useExamples } from "@/components/code/examples-provider";
import { useCustomization } from "./spinner-customization";

export default function LiveSnippet() {
  const { customization, item } = useCustomization();
  const { preview } = useExamples();

  return (
    <CodeBlock
      code={preview(customization)}
      event={{
        name: "Snippet Copied",
        properties: { spinner: item.slug },
      }}
      name="preview"
    />
  );
}
