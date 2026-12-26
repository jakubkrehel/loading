import assert from "node:assert/strict";
import { before, test } from "node:test";
import { build } from "vite";
import { measure, restyles } from "./fixture.mjs";

const layered = `
  @layer reset, base, utilities;
  @layer reset { a { font-weight: 400 } }
  @layer base { a { font-weight: 700 } }
  @layer utilities { .hidden { display: none } }`;
const unlayered = "a { font-weight: 700 } .hidden { display: none }";
const content = `<a href="#">Link</a>${"<p></p>".repeat(2000)}`;
const expected = {
  link: "700",
  arc: "inline-flex",
  wave: "none",
  width: "40px",
};

let client;
before(async () => {
  const [{ output }] = await build({
    configFile: false,
    logLevel: "silent",
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
    build: {
      write: false,
      lib: {
        entry: "tests/browser/fixtures/mount.mjs",
        formats: ["iife"],
        name: "client",
      },
    },
  });
  client = output[0].code;
});

async function visit(_, { source, lateStyles }) {
  const script = document.createElement("script");
  script.textContent = source;
  document.body.append(script);
  const flushStyles = () => document.body.getBoundingClientRect();
  flushStyles();
  window.client.mount("arc", { className: "custom" });
  flushStyles();
  window.client.mount("wave", { className: "hidden" });
  flushStyles();
  if (lateStyles) {
    const link = document.querySelector("link");
    await new Promise((resolve, reject) => {
      link.onload = resolve;
      link.onerror = reject;
      link.href = `data:text/css,${encodeURIComponent(lateStyles)}`;
    });
  }
  const look = (selector) => getComputedStyle(document.querySelector(selector));
  return {
    link: look("a").fontWeight,
    arc: look(".ld2-arc").display,
    wave: look(".ld2-wave").display,
    width: look(".ld2-arc").width,
  };
}

function checkRestyles(styles) {
  const { result, counts } = restyles(
    visit,
    { source: client },
    `<!doctype html><style>${styles} .custom { width: 40px }</style>${content}`
  );
  const page = counts.filter((count) => count > 100);
  assert.equal(page.length, 1, `Elements restyled: ${counts.join(", ")}`);
  assert.deepEqual(result, expected);
}

test("the first spinner of a type leaves a page with layers alone", () => {
  checkRestyles(layered);
});

test("spinner display survives a span reset in the first layer", () => {
  checkRestyles(`${layered} @layer reset { span { display: inline } }`);
});

test("a class in the reset layer can still hide a spinner", () => {
  checkRestyles(`@layer reset { span { display: inline } ${unlayered} }`);
});

test("a nested utility layer can hide a spinner", () => {
  checkRestyles(`@layer components { @layer utilities { ${unlayered} } }`);
});

test("the first spinner of a type leaves a page without layers alone", () => {
  checkRestyles(unlayered);
});

test("styles that load after a spinner keep their own layer order", () => {
  const styles = { source: client, lateStyles: layered };
  assert.deepEqual(
    measure(
      visit,
      styles,
      `<!doctype html><style>.custom { width: 40px }</style><link rel="stylesheet">${content}`
    ),
    expected
  );
});

test("an app without a base layer can still hide a spinner", () => {
  checkRestyles(layered.replaceAll("base", "theme"));
});

test("a spinner respects layers inside active media and support queries", () => {
  checkRestyles(`
    @media print { @layer paper; }
    @supports (display: unknown) { @layer missing; }
    @media screen {
      @supports (display: grid) { ${layered} }
    }
  `);
});

test("a hidden spinner stays hidden when the first layer changes", () => {
  const displays = measure(async (_, source) => {
    const frame = document.createElement("iframe");
    frame.width = "900";
    document.body.append(frame);
    const doc = frame.contentDocument;
    doc.head.innerHTML = `<style>
      @media (min-width: 700px) { @layer desktop; }
      @layer utilities, desktop;
      @layer utilities { .hidden { display: none; } }
    </style>`;
    const script = doc.createElement("script");
    script.textContent = source;
    doc.body.append(script);
    const win = frame.contentWindow;
    win.client.mount("arc", { className: "hidden" });
    const arc = doc.querySelector(".hidden");
    const display = () => win.getComputedStyle(arc).display;
    const values = [display()];
    for (const width of ["390", "900"]) {
      frame.width = width;
      await new Promise((resolve) => {
        win.requestAnimationFrame(() => win.requestAnimationFrame(resolve));
      });
      values.push(display());
    }
    return values;
  }, client);
  assert.deepEqual(displays, ["none", "none", "none"]);
});
