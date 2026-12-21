"use client";

import type { CopyEvent } from "@/components/ui/copy-button";
import { CodeFrame, CodeFrameLine } from "./code-frame";
import { useExamples } from "./examples-provider";

export default function CodeBlock({
  code,
  event,
  name,
}: {
  code?: string;
  event: CopyEvent;
  name: string;
}) {
  const { code: examples, highlights } = useExamples();
  const source = examples[name];
  const text = code ?? source;
  const copyEvent =
    code === undefined
      ? event
      : {
          ...event,
          properties: { ...event.properties, customized: code !== source },
        };

  return (
    <CodeFrame event={copyEvent} text={text}>
      {text.split("\n").map((line, index) => (
        <CodeFrameLine key={index} scroll={line.includes("data:image/")}>
          {highlights?.[line]?.map(([content, style], position) => (
            <span key={position} style={style}>
              {content}
            </span>
          )) ??
            (line || " ")}
        </CodeFrameLine>
      ))}
    </CodeFrame>
  );
}
