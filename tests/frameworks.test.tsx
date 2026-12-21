import { describe, expect, it } from "vitest";
import { drawing } from "../frameworks/drawings";
import { component } from "../frameworks/templates";
import { Arc } from "../src/arc";
import { Phases } from "../src/phases";
import { Radar } from "../src/radar";

describe("native templates", () => {
  it("rejects a layout switch without the matching option", () => {
    expect(() => drawing("arc", Arc, { switchOn: "rows" })).toThrow(
      "Missing rows option for arc"
    );
  });

  it("rejects static drawings with dynamic options or SVG ids", () => {
    expect(() => drawing("radar", Radar, "static")).toThrow(
      "Missing easing binding"
    );
    expect(() => drawing("phases", Phases, "static")).toThrow("SVG id binding");
  });

  it("requires a binding for each declared option", () => {
    expect(() =>
      drawing("arc", Arc, ({ spin }) => <svg {...spin()} />)
    ).toThrow("Missing cap binding");
  });

  it("rejects artwork missing a local SVG reference", () => {
    expect(() =>
      drawing("phases", Phases, ({ id }) => (
        <svg>
          <mask {...id} />
        </svg>
      ))
    ).toThrow("SVG mask binding");
  });

  it("rejects bindings for undeclared options", () => {
    expect(() =>
      drawing("phases", Phases, ({ spin }) => <svg {...spin()} />)
    ).toThrow("Unexpected easing binding");
  });

  it("rejects an unused attribute", () => {
    expect(() =>
      drawing("arc", Arc, ({ spin, stroke }) => {
        spin();
        return <svg {...stroke} />;
      })
    ).toThrow("Unused class binding");
  });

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
