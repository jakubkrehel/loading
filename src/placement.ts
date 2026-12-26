function findLowestLayer(root: Document | ShadowRoot): string {
  let fallback = "loading-dev";

  function firstLayer(sheet: CSSStyleSheet | null): string | undefined {
    try {
      if (!(sheet && matchMedia(sheet.media.mediaText).matches)) {
        return;
      }
      for (const rule of sheet.cssRules) {
        let name: string | undefined;
        if (rule instanceof CSSLayerStatementRule) {
          [name] = rule.nameList;
        } else if (rule instanceof CSSLayerBlockRule) {
          ({ name } = rule);
        } else if (rule instanceof CSSImportRule) {
          name = rule.layerName ?? firstLayer(rule.styleSheet);
        }
        if (name) {
          return name;
        }
      }
    } catch {
      fallback = "base";
    }
  }

  for (const sheet of root.styleSheets) {
    const layer = firstLayer(sheet);
    if (layer) {
      return layer;
    }
  }
  return fallback;
}

export function ensureDisplay(node: HTMLSpanElement | null) {
  if (!node) {
    return;
  }
  const tree = node.getRootNode();
  const root = tree instanceof ShadowRoot ? tree : node.ownerDocument;
  const target = "head" in root ? root.head : root;
  if (target.querySelector("style[data-ld-display]")) {
    return;
  }

  getComputedStyle(node).getPropertyValue("display");
  const style = node.ownerDocument.createElement("style");
  style.dataset.ldDisplay = "";
  style.textContent = `@layer ${findLowestLayer(root)} {
  :where(span[aria-hidden="true"][class^="ld2-"]) { display: inline-flex; }
}`;
  const last = Array.from(
    root.styleSheets,
    (sheet) => sheet.ownerNode
  ).findLast((owner) => owner && target.contains(owner));
  if (last) {
    last.after(style);
  } else {
    target.prepend(style);
  }
}
