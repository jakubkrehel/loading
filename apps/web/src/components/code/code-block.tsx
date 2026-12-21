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
  const { lines, text } = samples[framework];
  return (
    <CodeFrame event={event} text={code ?? text}>
      {code !== undefined && code !== text
        ? code
            .split("\n")
            .map((line, index) => (
              <CodeFrameLine key={index}>{line || " "}</CodeFrameLine>
            ))
        : lines.map((line, index) => (
            <CodeFrameLine key={index}>
              {line.length === 0
                ? " "
                : line.map(([content, style], position) => (
                    <span key={position} style={style}>
                      {content}
                    </span>
                  ))}
            </CodeFrameLine>
          ))}
    </CodeFrame>
  );
}
