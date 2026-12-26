import { SPINNERS } from "loading-dev";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

export function mount(name, props) {
  const host = document.createElement("div");
  document.body.append(host);
  const spinner = createElement(SPINNERS[name], props);
  flushSync(() => createRoot(host).render(spinner));
}
