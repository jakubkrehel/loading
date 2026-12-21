import { getSpinner, type SpinnerParams, spinnerParams } from "@/lib/catalog";
import { FRAMEWORKS, findFramework } from "@/lib/frameworks";
import { spinnerMarkdown } from "@/lib/spinner-markdown";
import { textResponse } from "@/lib/text-response";

export const dynamicParams = false;

export function generateStaticParams() {
  return spinnerParams().flatMap(({ slug }) =>
    FRAMEWORKS.map(({ value }) => ({
      framework: value === "react" ? [] : [value],
      slug,
    }))
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<SpinnerParams & { framework?: string[] }> }
) {
  const { slug, framework = [] } = await params;
  const selected = findFramework(framework[0] ?? "react");
  const item = getSpinner(slug);
  if (!item || !selected || framework.length > 1) {
    return new Response("Not found", { status: 404 });
  }

  return textResponse(await spinnerMarkdown(item, selected), "markdown");
}
