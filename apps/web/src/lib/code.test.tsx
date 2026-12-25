import { describe, expect, it } from "vitest";
import { markdownHref } from "./catalog/entry";
import { exampleCode, opacityRule } from "./code";

describe("customized snippets", () => {
  it("keeps full-opacity snippets free of a wrapper", () => {
    const expected = `import { Arc } from "loading-dev";

export function ArcDemo() {
  return <Arc size={48} />;
}`;
    const elements = [{ size: 48 }];

    expect(exampleCode("Arc", { elements }).text).toBe(expected);
    expect(exampleCode("Arc", { elements, opacity: 100 }).text).toBe(expected);
  });

  it.each([0, 1, 50, 99])(
    "preserves %i percent opacity in the copied code",
    (opacity) => {
      expect(
        exampleCode("Arc", { elements: [{ size: 48 }], opacity }).text
      ).toBe(
        `import { Arc } from "loading-dev";

export function ArcDemo() {
  return (
    <div style={{ opacity: ${opacity / 100} }}>
      <Arc size={48} />
    </div>
  );
}`
      );
    }
  );

  it("keeps attributes sorted when a long snippet wraps", () => {
    const code = exampleCode("Trace", {
      elements: [
        {
          size: 96,
          easing: "stacked",
          duration: 1200,
          color: "#ff0000",
          cap: "flat",
        },
      ],
    }).text;

    expect(code).toContain(`    <Trace
      cap="flat"
      color="#ff0000"
      duration={1200}
      easing="stacked"
      size={96}
    />`);
  });

  it("retains other customizations inside the opacity wrapper", () => {
    const code = exampleCode("Arc", {
      elements: [{ cap: "flat", color: "#ff0000", duration: 1200, size: 96 }],
      opacity: 50,
    }).text;

    expect(code).toContain("<div style={{ opacity: 0.5 }}>");
    expect(code).toContain(
      '<Arc cap="flat" color="#ff0000" duration={1200} size={96} />'
    );
  });
});

describe("framework examples", () => {
  it("binds Vue numbers and uses native template attributes", () => {
    expect(
      exampleCode(
        "Arc",
        {
          elements: [
            { className: "loader", duration: 0, playState: "paused", size: 24 },
          ],
        },
        "vue"
      ).text
    ).toBe(`<script setup>
import { Arc } from "loading-dev/vue";
</script>

<template>
  <Arc class="loader" :duration="0" play-state="paused" :size="24" />
</template>`);
  });

  it("copies Astro frontmatter and a custom opacity", () => {
    expect(
      exampleCode(
        "Steps",
        { elements: [{ rows: "double", size: 48 }], opacity: 50 },
        "astro"
      ).text
    ).toBe(`---
import { Steps } from "loading-dev/astro";
---

<div style="opacity: 0.5">
  <Steps rows="double" size={48} />
</div>`);
  });

  it("renders a Svelte demo with multiple indicators and a single script", () => {
    expect(
      exampleCode("Wave", { elements: [{ size: 16 }, { size: 32 }] }, "svelte")
        .text
    ).toBe(`<script>
  import { Wave } from "loading-dev/svelte";
</script>

<div style="display: flex; align-items: center; gap: 1.5rem">
  <Wave size={16} />
  <Wave size={32} />
</div>`);
  });

  it("keeps a custom class rule with the rendered example", () => {
    const css = ".faint { opacity: 0.4; }";
    const example = {
      css: opacityRule("faint", 0.4),
      elements: [{ className: "faint", size: 32 }],
    };
    const react = exampleCode("Arc", example, "react", "ClassName").text;

    expect(react).toContain("export function ArcClassName()");
    expect(react).toContain(`<style>{"${css}"}</style>`);
    expect(react).toContain('<Arc className="faint" size={32} />');

    for (const framework of ["vue", "astro", "svelte"] as const) {
      const code = exampleCode("Arc", example, framework).text;

      expect(code).toContain('class="faint"');
      expect(code).toContain(css);
    }
  });

  it("keeps existing Markdown links and adds framework paths", () => {
    expect(markdownHref("arc")).toBe("/spinners/arc/markdown");
    expect(markdownHref("arc", "react")).toBe(markdownHref("arc"));
    expect(markdownHref("arc", "astro")).toBe("/spinners/arc/markdown/astro");
  });
});
