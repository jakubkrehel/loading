import { SPINNERS } from "loading-dev";
import CodeBlock from "@/components/code/code-block";
import CodePanel from "@/components/mdx/code-panel";
import type { SpinnerItem } from "@/lib/catalog";
import { DEMO_ROW } from "@/lib/code";
import { demoCode, demoElements } from "@/lib/demos";
import { codeSamples } from "@/lib/highlight";

export default function Demo({
  item,
  name,
}: {
  item: SpinnerItem;
  name: string;
}) {
  const Spinner = SPINNERS[item.slug];
  const elements = demoElements(item, name);

  return (
    <CodePanel className="mt-8">
      <div className="flex min-h-60 [content-visibility:auto] items-center justify-center rounded-2xl border border-border bg-surface p-1">
        <div className={DEMO_ROW}>
          {elements.map((props, index) => (
            <Spinner key={index} {...props} />
          ))}
        </div>
      </div>
      <CodeBlock
        event={{ name: "Demo Copied", properties: { spinner: item.slug } }}
        samples={codeSamples((framework) =>
          demoCode(item, name, framework, elements)
        )}
      />
    </CodePanel>
  );
}
