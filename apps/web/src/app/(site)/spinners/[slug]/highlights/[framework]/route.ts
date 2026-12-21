import { getSpinner, type SpinnerParams, spinnerParams } from "@/lib/catalog";
import { FRAMEWORKS, findFramework } from "@/lib/frameworks";
import { highlight } from "@/lib/highlight";

export const dynamicParams = false;

export function generateStaticParams() {
  const formats = FRAMEWORKS.filter(({ value }) => value !== "react");
  return spinnerParams().flatMap(({ slug }) =>
    formats.map(({ value }) => ({ framework: value, slug }))
  );
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<SpinnerParams & { framework: string }> }
) {
  const { slug, framework } = await params;
  const item = getSpinner(slug);
  const selected = findFramework(framework);
  if (!item || !selected || selected === "react") {
    return new Response("Not found", { status: 404 });
  }
  return Response.json(highlight(item, selected));
}
