import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SPINNER_OPTIONS, SPINNERS, type SpinnerName } from "../src";

describe.each(Object.entries(SPINNERS))("%s", (name, Spinner) => {
  const options = SPINNER_OPTIONS[name as SpinnerName] ?? [];

  it("renders decoratively without overriding inherited appearance or motion", () => {
    const html = renderToStaticMarkup(<Spinner />);

    expect(html).toContain('aria-hidden="true"');
    expect(html).not.toContain("<div");
    expect(html).toContain(`class="ld2-${name}"`);
    expect(html).toContain('style="--ld-size:20px"');
    expect(html).not.toContain("--ld-duration:");
    expect(html).not.toContain("--ld-play-state:");
    expect(html).toContain("currentColor");
    expect(html).toContain(`class="ld2-${name}-drawing"`);
    expect(html).not.toMatch(/undefined|NaN|\[object Object\]/);
  });

  it("applies explicit appearance and motion props to the root", () => {
    const html = renderToStaticMarkup(
      <Spinner
        className="custom-spinner"
        color="rebeccapurple"
        duration={1500}
        playState="paused"
        size={32}
      />
    );

    expect(html).toContain(`class="ld2-${name} custom-spinner"`);
    expect(html).toContain(
      'style="--ld-size:32px;color:rebeccapurple;--ld-duration:1500ms;--ld-play-state:paused"'
    );

    const running = renderToStaticMarkup(<Spinner playState="running" />);

    expect(running).toContain("--ld-play-state:running");
  });

  it("sizes the artwork independently of the requested square", () => {
    const html = renderToStaticMarkup(<Spinner size={24} />);
    const frame = html.split(`.ld2-${name} {`)[1].split("}")[0];

    expect(frame).toContain("width: var(--ld-size, 20px)");
    expect(frame).toContain("height: var(--ld-size, 20px)");
    expect(frame).toContain("--ld-drawing-size: calc(var(--ld-size, 20px) * ");
    expect(html).toContain(`style="--ld-size:24px"><`);
    expect(html).toContain(`class="ld2-${name}-drawing"`);
    expect(html).toContain("--ld-size: var(--ld-drawing-size)");
  });

  it("preserves explicitly supplied zero values", () => {
    const html = renderToStaticMarkup(<Spinner duration={0} size={0} />);

    expect(html).toContain('style="--ld-size:0px;--ld-duration:0ms"');
  });

  it("ships inheritable motion CSS and a reduced-motion fallback", () => {
    const html = renderToStaticMarkup(<Spinner />);

    expect(html).toContain("var(--ld-duration,");
    expect(html).toContain("var(--ld-play-state, running)");
    expect(html.match(/animation: ld2-/g)).toHaveLength(
      html.match(/animation-play-state:/g)?.length ?? 0
    );
    expect(html).toContain("@media (prefers-reduced-motion: reduce)");
    expect(html).toContain("animation: none;");
  });

  it("emits one stylesheet when multiple instances render together", () => {
    const html = renderToStaticMarkup(
      <>
        <Spinner />
        <Spinner size={40} />
      </>
    );

    expect(html.split("<style ")).toHaveLength(2);
    expect(html).toContain(`data-href="ld2-${name}"`);
    expect(html.split(`class="ld2-${name}"`)).toHaveLength(3);
  });

  it("changes markup for every declared option value", () => {
    const baseline = renderToStaticMarkup(<Spinner />);

    for (const { prop, values } of options) {
      expect(
        renderToStaticMarkup(createElement(Spinner, { [prop]: values[0] }))
      ).toBe(baseline);

      for (const value of values.slice(1)) {
        const html = renderToStaticMarkup(
          createElement(Spinner, { [prop]: value })
        );

        expect(html).not.toBe(baseline);
        expect(html).not.toMatch(/undefined|NaN|\[object Object\]/);
      }
    }
  });
});
