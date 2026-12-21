"use client";

import type { CopyEvent } from "@/components/ui/copy-button";
import type { Snippet } from "@/lib/code";
import { CodeFrame, CodeFrameLine } from "./code-frame";
import { useExamples } from "./examples-provider";

export default function CodeBlock({
  code,
  event,
  name,
}: {
  code?: Snippet;
  event: CopyEvent;
  name: string;
}) {
  const { code: examples, colors } = useExamples();
  const source = examples[name];
  const { lines, text } = code ?? source;
  const copyEvent =
    code === undefined
      ? event
      : {
          ...event,
          properties: { ...event.properties, customized: text !== source.text },
        };

  return (
    <CodeFrame event={copyEvent} text={text}>
      {lines.map((line, index) => (
        <CodeFrameLine color={colors.plain} key={index}>
          {line.length === 0
            ? " "
            : line.map((part, position) =>
                typeof part === "string" ? (
                  part
                ) : (
                  <span key={position} style={{ color: colors[part.kind] }}>
                    {part.text}
                  </span>
                )
              )}
        </CodeFrameLine>
      ))}
    </CodeFrame>
  );
}
