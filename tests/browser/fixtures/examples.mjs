import artwork from "../../../apps/web/build/html.json";
import { getSpinner } from "../../../apps/web/src/lib/catalog";
import { exampleCode } from "../../../apps/web/src/lib/code";
import { examples } from "../../../apps/web/src/lib/demos";
import { htmlExample } from "../../../apps/web/src/lib/html";

export function samples(framework, cases) {
  const snippets = cases.map(({ slug, Spinner, attributes }) =>
    framework === "html"
      ? htmlExample(artwork[slug], { elements: [attributes] })
      : exampleCode(Spinner.name, { elements: [attributes] }, framework)
  );
  const { code: demos } = examples(getSpinner("arc"), framework, artwork.arc);
  return { snippets, size: demos.size, classes: demos["class-name"] };
}
