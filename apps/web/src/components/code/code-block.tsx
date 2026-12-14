import type { CopyEvent } from "@/components/ui/copy-button";
import { highlight } from "@/lib/highlight";
import { CodeFrame, CodeFrameLine } from "./code-frame";

export default function CodeBlock({
  code,
  event,
}: {
  code: string;
  event?: CopyEvent;
}) {
  return (
    <CodeFrame event={event} text={code}>
      <HighlightedLines code={code} />
    </CodeFrame>
  );
}

export function HighlightedLines({ code }: { code: string }) {
  return highlight(code).map((line, index) => (
    <CodeFrameLine key={index}>
      {line.length === 0
        ? " "
        : line.map((token) => (
            <span key={token.offset} style={token.htmlStyle}>
              {token.content}
            </span>
          ))}
    </CodeFrameLine>
  ));
}
