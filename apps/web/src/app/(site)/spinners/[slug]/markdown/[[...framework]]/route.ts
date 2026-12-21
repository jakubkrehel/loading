import { type SpinnerParams, spinnerParams } from "@/lib/catalog";
import { FRAMEWORKS } from "@/lib/frameworks";
import { getSpinnerDocument } from "@/lib/spinner-markdown";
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
  const selected = FRAMEWORKS.find(
    ({ value }) => value === (framework[0] ?? "react")
  );
  const document = await getSpinnerDocument(slug);

  if (!document || !selected || framework.length > 1) {
    return new Response("Not found", { status: 404 });
  }

  return textResponse(document.markdown[selected.value], "markdown");
}
