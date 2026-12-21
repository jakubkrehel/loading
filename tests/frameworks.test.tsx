import { describe, expect, it } from "vitest";
import { drawing } from "../frameworks/drawings";
import { component } from "../frameworks/templates";
import { Phases } from "../src/phases";

describe("native templates", () => {
  const sharedMask = drawing("phases", Phases, ({ id, mask }) => (
    <svg>
      <defs>
        <mask {...id} />
      </defs>
      <circle {...mask} />
      <rect {...mask} />
    </svg>
  ));

  it.each([
    ["astro", "id={uid}", "mask={'url(#' + uid + ')'}"],
    ["svelte", "id={uid}", "mask={'url(#' + uid + ')'}"],
    ["vue", ':id="uid"', `:mask="'url(#' + uid + ')'"`],
  ] as const)(
    "%s binds every reference to the same instance ID",
    (framework, definition, reference) => {
      const source = component(sharedMask, framework);
      expect(source).toContain(`<mask ${definition}>`);
      expect(source).toContain(`<circle ${reference}>`);
      expect(source).toContain(`<rect ${reference}>`);
      expect(source).not.toContain("data-ld-");
    }
  );
});
