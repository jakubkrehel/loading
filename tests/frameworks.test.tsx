import { describe, expect, it } from "vitest";
import { drawing, type Source } from "../frameworks/drawings";
import { component } from "../frameworks/templates";
import { drawing as arc } from "../src/arc";
import { drawing as phases } from "../src/phases";
import { drawing as ring } from "../src/ring";

describe("native templates", () => {
  function compileArc(artwork: Source["artwork"]) {
    return drawing("arc", "Arc", { ...arc, artwork });
  }

  function compileMask(artwork: Source["artwork"]) {
    return drawing("phases", "Phases", { ...phases, artwork });
  }

  it("rejects a drawing or artwork from a spinner with identical options", () => {
    expect(() => drawing("arc", "Arc", ring)).toThrow("Expected arc drawing");
    expect(() => compileArc(ring.artwork)).toThrow(
      "Unexpected artwork for arc"
    );
  });

  it("rejects a layout switch without the matching option", () => {
    expect(() =>
      drawing("arc", "Arc", {
        ...arc,
        artwork: () => <svg className="ld2-arc-drawing" />,
        layout: { switchOn: "rows" },
      })
    ).toThrow("Missing rows option for arc");
  });

  it("rejects layout branches that would drop dynamic bindings", () => {
    expect(() =>
      drawing("arc", "Arc", { ...arc, layout: { switchOn: "cap" } })
    ).toThrow("Layout alternatives must be static");
  });

  it("requires a binding for each declared option", () => {
    expect(() =>
      compileArc(({ spin }) => (
        <svg className="ld2-arc-drawing">
          <circle {...spin()} />
        </svg>
      ))
    ).toThrow("Missing cap binding");
  });

  it("rejects bindings for undeclared options", () => {
    expect(() => compileMask(({ spin }) => <svg {...spin()} />)).toThrow(
      "Unexpected easing binding"
    );
  });

  it("rejects an unused attribute", () => {
    expect(() =>
      compileArc(({ spin, stroke }) => {
        spin();
        return <svg {...stroke} />;
      })
    ).toThrow("Unused class binding");
  });

  it("rejects an unbound SVG id or reference", () => {
    expect(() => compileMask(() => <svg id="static" />)).toThrow("Unbound SVG");
    expect(() => compileMask(() => <svg mask="url(#static)" />)).toThrow(
      "Unbound SVG"
    );
  });

  it("requires both sides of an SVG reference", () => {
    expect(() => compileMask(({ id }) => <svg {...id} />)).toThrow(
      "Unpaired SVG"
    );
    expect(() => compileMask(({ mask }) => <svg {...mask} />)).toThrow(
      "Unpaired SVG"
    );
  });

  it("rejects two definitions sharing one generated SVG id", () => {
    expect(() =>
      compileMask(({ id, mask }) => (
        <svg>
          <defs>
            <mask {...id} />
            <mask {...id} />
          </defs>
          <circle {...mask} />
        </svg>
      ))
    ).toThrow("Multiple SVG ids");
  });

  const sharedMask = compileMask(({ id, mask }) => (
    <svg className="ld2-phases-drawing">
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
