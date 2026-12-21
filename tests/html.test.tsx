import { describe, expect, it } from "vitest";
import { htmlExample } from "../apps/web/src/lib/html";
import { drawing, htmlArtwork } from "../frameworks/drawings";
import { Arc, artwork as arcDrawing } from "../src/arc";
import { Phases, artwork as phasesDrawing } from "../src/phases";
import { Radar, artwork as radarDrawing } from "../src/radar";

describe("standalone HTML", () => {
  const arc = htmlArtwork(drawing("arc", Arc, arcDrawing));

  it("copies the actual artwork and CSS with the selected controls", () => {
    const html = htmlExample(arc, {
      elements: [
        {
          cap: "flat",
          color: "#f97316",
          duration: 1234,
          easing: "stacked",
          size: 96,
        },
      ],
      opacity: 50,
    });
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('class="ld2-arc-spin ld2-arc-spin-stacked"');
    expect(html).toContain('stroke-linecap="butt"');
    expect(html).toContain(
      "--ld-size: 96px; color: #f97316; --ld-duration: 1234ms; opacity: 0.5"
    );
    expect(html).toContain("@keyframes ld2-arc-rotate");
    expect(html).toContain("@media (prefers-reduced-motion: reduce)");
    expect(html).not.toMatch(
      /<script|<template|<link|@import|loading-dev|data-ld-/
    );
  });

  it("uses the default for omitted options and shares the demo stylesheet", () => {
    const html = htmlExample(arc, {
      css: ".faint { opacity: 0.4; }",
      elements: [
        { cap: "flat", className: "faint", size: 16 },
        { easing: "ease-in-out", playState: "paused", size: 40 },
      ],
    });
    expect(html.match(/<style>/g)).toHaveLength(1);
    expect(html).toContain(".faint { opacity: 0.4; }");
    expect(html).toContain("display: flex; align-items: center; gap: 1.5rem");
    expect(html).toContain('class="ld2-arc-spin"');
    expect(html).toContain('class="ld2-arc-spin ld2-arc-spin-ease-in-out"');
    expect(html).toContain('stroke-linecap="round"');
    expect(html).toContain("--ld-play-state: paused");
  });

  it("escapes attributes and preserves zero opacity", () => {
    const html = htmlExample(arc, {
      elements: [{ className: 'a"b&c<d' }],
      opacity: 0,
    });
    expect(html).toContain('class="ld2-arc a&quot;b&amp;c&lt;d"');
    expect(html).toContain("opacity: 0");
  });

  it.each([
    htmlArtwork(drawing("radar", Radar, radarDrawing)),
    htmlArtwork(drawing("phases", Phases, phasesDrawing)),
  ])("keeps each $slug SVG reference in its own tree", (artwork) => {
    const html = htmlExample(artwork, {
      elements: [{ size: 16 }, { size: 32 }],
    });
    const roots = [
      ...html.matchAll(/<template shadowrootmode="open">(.+?)<\/template>/gs),
    ];
    expect(roots).toHaveLength(2);
    for (const [, root] of roots) {
      const id = root.match(/id="([^"]+)"/)?.[1];
      expect(id).toBeTruthy();
      expect(root).toContain(`url(#${id})`);
      expect(root).toContain("<style>");
    }
  });
});
