import { describe, expect, it } from "vitest";
import { markdownHref } from "./catalog/entry";
import { exampleCode, snippetCode } from "./code";

describe("customized snippets", () => {
  it("keeps full-opacity snippets free of a wrapper", () => {
    const expected = `import { Arc } from "loading-dev";

export function ArcDemo() {
  return <Arc size={48} />;
}`;
    expect(snippetCode("Arc", { size: 48 })).toBe(expected);
    expect(snippetCode("Arc", { size: 48 }, 100)).toBe(expected);
  });

  it.each([0, 1, 50, 99])(
    "preserves %i percent opacity in the copied code",
    (opacity) => {
      expect(snippetCode("Arc", { size: 48 }, opacity)).toBe(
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
    const code = snippetCode("Trace", {
      size: 96,
      easing: "stacked",
      duration: 1200,
      color: "#ff0000",
      cap: "flat",
    });
    expect(code).toContain(`    <Trace
      cap="flat"
      color="#ff0000"
      duration={1200}
      easing="stacked"
      size={96}
    />`);
  });

  it("retains other customizations inside the opacity wrapper", () => {
    const code = snippetCode(
      "Arc",
      { cap: "flat", color: "#ff0000", duration: 1200, size: 96 },
      50
    );
    expect(code).toContain("<div style={{ opacity: 0.5 }}>");
    expect(code).toContain(
      '<Arc cap="flat" color="#ff0000" duration={1200} size={96} />'
    );
  });
});

describe("framework examples", () => {
  it("binds Vue numbers and uses native template attributes", () => {
    expect(
      snippetCode(
        "Arc",
        { className: "loader", duration: 0, playState: "paused", size: 24 },
        100,
        "vue"
      )
    ).toBe(`<script setup>
import { Arc } from "loading-dev/vue";
</script>

<template>
  <Arc class="loader" :duration="0" play-state="paused" :size="24" />
</template>`);
  });

  it("copies Astro frontmatter and a custom opacity", () => {
    expect(
      snippetCode("Steps", { rows: "double", size: 48 }, 50, "astro")
    ).toBe(`---
import { Steps } from "loading-dev/astro";
---

<div style="opacity: 0.5">
  <Steps rows="double" size={48} />
</div>`);
  });

  it("renders a Svelte demo with multiple indicators and a single script", () => {
    expect(
      exampleCode("Wave", "Size", [{ size: 16 }, { size: 32 }], "svelte")
    ).toBe(`<script>
  import { Wave } from "loading-dev/svelte";
</script>

<div class="flex items-center gap-6">
  <Wave size={16} />
  <Wave size={32} />
</div>`);
  });

  it("keeps existing Markdown links and adds framework paths", () => {
    expect(markdownHref("arc")).toBe("/spinners/arc/markdown");
    expect(markdownHref("arc", "react")).toBe(markdownHref("arc"));
    expect(markdownHref("arc", "astro")).toBe("/spinners/arc/markdown/astro");
    expect(markdownHref("arc", "html")).toBe("/spinners/arc/markdown/html");
  });
});
