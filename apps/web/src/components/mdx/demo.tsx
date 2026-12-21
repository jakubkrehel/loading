import { SPINNERS } from "loading-dev";
import CodeBlock from "@/components/code/code-block";
import CodePanel from "@/components/mdx/code-panel";
import type { SpinnerItem } from "@/lib/catalog";
import { DEMO_ROW, lineText } from "@/lib/code";
import { demo } from "@/lib/demos";

export default function Demo({
  item,
  name,
}: {
  item: SpinnerItem;
  name: string;
}) {
  const Spinner = SPINNERS[item.slug];
  const { css, elements } = demo(item, name);

  return (
    <CodePanel className="mt-8">
      <div className="flex min-h-60 [content-visibility:auto] items-center justify-center rounded-2xl border border-border bg-surface p-1">
        {css && <style>{lineText(css)}</style>}
        <div style={DEMO_ROW}>
          {elements.map((props, index) => (
            <Spinner key={index} {...props} />
          ))}
        </div>
      </div>
      <CodeBlock
        event={{ name: "Demo Copied", properties: { spinner: item.slug } }}
        name={name}
      />
    </CodePanel>
  );
}
