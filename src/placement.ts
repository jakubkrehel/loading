function findLowestLayer(root: Document | ShadowRoot): string {
  let fallback = "loading-dev";

  function firstLayer(rules: CSSRuleList): string | undefined {
    for (const rule of rules) {
      let name: string | undefined;
      if (rule instanceof CSSLayerStatementRule) {
        [name] = rule.nameList;
      } else if (rule instanceof CSSLayerBlockRule) {
        ({ name } = rule);
        if (name) {
          const nested = firstLayer(rule.cssRules);
          return nested ? `${name}.${nested}` : name;
        }
      } else if (rule instanceof CSSImportRule) {
        name = rule.layerName ?? sheetLayer(rule.styleSheet);
      } else if (
        (rule instanceof CSSMediaRule &&
          matchMedia(rule.conditionText).matches) ||
        (rule instanceof CSSSupportsRule && CSS.supports(rule.conditionText))
      ) {
        name = firstLayer(rule.cssRules);
      }
      if (name) {
        return name;
      }
    }
  }

  function sheetLayer(sheet: CSSStyleSheet | null): string | undefined {
    try {
      if (
        sheet &&
        !sheet.disabled &&
        matchMedia(sheet.media.mediaText).matches
      ) {
        return firstLayer(sheet.cssRules);
      }
    } catch {
      fallback = "base";
    }
  }

  for (const sheet of root.styleSheets) {
    const layer = sheetLayer(sheet);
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
  span:where([aria-hidden="true"][class^="ld2-"]) { display: inline-flex; }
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
