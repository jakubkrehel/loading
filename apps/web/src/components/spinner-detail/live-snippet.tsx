"use client";

import { lazy, type ReactNode, Suspense } from "react";
import { CodeFrame, CodeFrameLine } from "@/components/code/code-frame";
import { snippet } from "@/lib/customization";
import { useCustomization } from "./spinner-customization";

const HighlightedLines = lazy(async () => {
  const block = await import("@/components/code/code-block");
  return { default: block.HighlightedLines };
});

export default function LiveSnippet({
  children,
  initialCode,
}: {
  children: ReactNode;
  initialCode: string;
}) {
  const { customization, item } = useCustomization();
  const code = snippet(item, customization);
  const customized = code !== initialCode;

  return (
    <CodeFrame
      event={{
        name: "Snippet Copied",
        properties: { customized, format: "react", spinner: item.slug },
      }}
      text={code}
    >
      {customized ? (
        <Suspense
          fallback={code
            .split("\n")
            .map((line, index) => (
              <CodeFrameLine key={index}>{line || " "}</CodeFrameLine>
            ))}
        >
          <HighlightedLines code={code} />
        </Suspense>
      ) : (
        children
      )}
    </CodeFrame>
  );
}
