import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { after, before } from "node:test";
import { SPINNER_MOTION, SPINNERS } from "loading-dev";
import { createElement as element } from "react";
import { renderToStaticMarkup } from "react-dom/server";

function browser(args, input) {
  return execFileSync("agent-browser", ["--session", "loading", ...args], {
    encoding: "utf8",
    input,
  });
}

before(() => {
  browser(["tab", "new", "about:blank"]);
  browser(["set", "media", "light"]);
});
after(() => browser(["tab", "close"]));

const catalog = render(
  Object.entries(SPINNERS).map(([name, Spinner]) =>
    element(
      "p",
      { key: name, id: name },
      element(Spinner, { size: 24, playState: "paused" }),
      element(Spinner, { className: "hidden" })
    )
  )
);

function render(children) {
  return renderToStaticMarkup(
    element(
      "html",
      null,
      element(
        "head",
        null,
        element(
          "style",
          null,
          "@layer theme, base, components, utilities; @layer utilities { .hidden {display:none} }"
        )
      ),
      element("body", null, children)
    )
  );
}

function inspect(markup, probe, data, motion) {
  document.open();
  document.write(markup);
  document.close();

  function spinner(name, size) {
    const root = document.getElementById(name).firstElementChild;
    if (size !== undefined) {
      root.style.setProperty("--ld-size", `${size}px`);
    }
    const drawing = root.firstElementChild;
    const animations = drawing.getAnimations({ subtree: true });

    const cells = [...drawing.children];
    function seek(phase) {
      for (const animation of animations) {
        animation.currentTime = motion[name] * phase;
      }
    }
    function levels(phase) {
      seek(phase);
      return cells.map((cell) => Number(getComputedStyle(cell).opacity));
    }
    return { root, drawing, animations, cells, seek, levels };
  }
  return probe(spinner, data, motion);
}

export function measure(probe, data, markup = catalog) {
  const script = `(${inspect})(${JSON.stringify(markup)}, ${probe}, ${JSON.stringify(data)}, ${JSON.stringify(SPINNER_MOTION)})`;
  return JSON.parse(browser(["eval", "--stdin"], script));
}

export function restyles(probe, data, markup) {
  const root = mkdtempSync(resolve(tmpdir(), "loading-trace-"));
  const trace = resolve(root, "trace.json");
  try {
    browser(["profiler", "start", "--categories", "devtools.timeline"]);
    const result = measure(probe, data, markup);
    browser(["profiler", "stop", trace]);
    const counts = JSON.parse(readFileSync(trace, "utf8"))
      .traceEvents.filter(({ name }) => name === "UpdateLayoutTree")
      .sort((a, b) => a.ts - b.ts)
      .map(({ args }) => args.elementCount);
    return { result, counts };
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

export function opacityFrames(name, count) {
  return measure(
    (spinner, options) => {
      const { levels } = spinner(options.name);
      return Array.from({ length: options.count }, (_, i) =>
        levels(i / options.count)
      );
    },
    { name, count }
  );
}

export function reducedMotion(probe, data, markup) {
  browser(["set", "media", "light", "reduced-motion"]);
  try {
    return measure(probe, data, markup);
  } finally {
    browser(["set", "media", "light"]);
  }
}

export function measureBlocks(legacyFirst) {
  const legacy = element(
    "style",
    { href: "ld-blocks", precedence: "loading-dev", key: "old" },
    ".ld-blocks { display:grid; width:24px; height:24px } .ld-blocks-cell { height: 24px }"
  );
  const current = element(SPINNERS.blocks, { key: "new", size: 24 });
  const original = element(
    "div",
    { key: "original", className: "ld-blocks" },
    element("div", { className: "ld-blocks-cell" })
  );
  return measure(
    () => ({
      originalHeight: document.querySelector(".ld-blocks-cell").offsetHeight,
      heights: Array.from(
        document.querySelectorAll("body > span > span > span"),
        (cell) => cell.offsetHeight
      ),
    }),
    null,
    render(
      legacyFirst ? [legacy, original, current] : [current, legacy, original]
    )
  );
}
