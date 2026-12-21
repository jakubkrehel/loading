"use client";

import type { CopyEvent } from "@/components/ui/copy-button";
import type { CodeSamples } from "@/lib/highlight";
import { CodeFrame, CodeFrameLine } from "./code-frame";
import { useFramework } from "./framework-provider";

export default function CodeBlock({
  code,
  event,
  samples,
}: {
  code?: string;
  event: CopyEvent;
  samples: CodeSamples;
}) {
  const { framework } = useFramework();
  const tokens = samples[framework];
  const lines = tokens.map((line) => line.map(([content]) => content).join(""));
  const source = lines.join("\n");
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
          {line && line === lines[index]
            ? tokens[index].map(([content, style], position) => (
                <span key={position} style={style}>
                  {content}
                </span>
              ))
            : line || " "}
        </CodeFrameLine>
      ))}
    </CodeFrame>
  );
}
