function findLowestLayer(root: Document | ShadowRoot): string {
  const queries = new Map<string, MediaQueryList>();
  let fallback = "loading-dev";

  function matches(condition: string) {
    if (!condition) {
      return true;
    }
    const query = queries.get(condition) ?? matchMedia(condition);
    queries.set(condition, query);
    return query.matches;
  }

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
      } else if (rule instanceof CSSMediaRule) {
        const nested = firstLayer(rule.cssRules);
        if (nested && matches(rule.conditionText)) {
          return nested;
        }
      } else if (
        rule instanceof CSSSupportsRule &&
        CSS.supports(rule.conditionText)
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
      if (sheet && !sheet.disabled && matches(sheet.media.mediaText)) {
        return firstLayer(sheet.cssRules);
      }
    } catch {
      fallback = "base";
    }
  }

  for (const sheet of root.styleSheets) {
    if (
      sheet.ownerNode instanceof HTMLStyleElement &&
      Object.hasOwn(sheet.ownerNode.dataset, "ldDisplay")
    ) {
      continue;
    }
    const layer = sheetLayer(sheet);
    if (layer) {
      fallback = layer;
      break;
    }
  }
  if (queries.size) {
    watchLayerChanges(new WeakRef(root), queries);
  }
  return fallback;
}

function watchLayerChanges(
  ref: WeakRef<Document | ShadowRoot>,
  queries: Map<string, MediaQueryList>
) {
  const controller = new AbortController();
  const refresh = () => {
    controller.abort();
    const root = ref.deref();
    const style = root?.querySelector<HTMLStyleElement>(
      "style[data-ld-display]"
    );
    if (root && style) {
      placeDisplay(root, style);
    }
  };
  for (const query of queries.values()) {
    query.addEventListener("change", refresh, { signal: controller.signal });
  }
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
  placeDisplay(root, style);
}

function placeDisplay(root: Document | ShadowRoot, style: HTMLStyleElement) {
  style.textContent = `@layer ${findLowestLayer(root)} {
  span:where([aria-hidden="true"][class^="ld2-"]) { display: inline-flex; }
}`;
  if (style.parentNode) {
    return;
  }
  const target = "head" in root ? root.head : root;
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
