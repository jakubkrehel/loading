import { getSpinner } from "../../../apps/web/src/lib/catalog";
import { exampleCode } from "../../../apps/web/src/lib/code";
import { examples } from "../../../apps/web/src/lib/demos";

export function samples(framework, cases) {
  const snippets = cases.map(
    ({ Spinner, attributes }) =>
      exampleCode(Spinner.name, { elements: [attributes] }, framework).text
  );
  const { code: demos } = examples(getSpinner("arc"), framework);
  return { snippets, size: demos.size.text, classes: demos["class-name"].text };
}
