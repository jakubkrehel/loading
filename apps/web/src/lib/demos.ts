import { SPINNER_MOTION, type SpinnerName } from "loading-dev";
import type { SpinnerItem } from "./catalog";
import {
  componentName,
  type Example,
  exampleCode,
  opacityRule,
  pascalCase,
  type Snippet,
} from "./code";
import {
  type Customization,
  customizationProps,
  initialCustomization,
} from "./customization";
import type { Framework } from "./frameworks";

const DEMO_SIZE = 32;
const MUTED_CLASS = "loading-muted";

const SHARED_DEMOS: Record<string, (slug: SpinnerName) => Example> = {
  "class-name": () => ({
    elements: [{ className: MUTED_CLASS, size: DEMO_SIZE }],
    css: opacityRule(MUTED_CLASS, 0.4),
  }),
  color: () => ({ elements: [{ color: "#f97316", size: DEMO_SIZE }] }),
  duration: (slug) => ({
    elements: [{ duration: SPINNER_MOTION[slug] * 2, size: DEMO_SIZE }],
  }),
  "play-state": () => ({
    elements: [{ playState: "paused", size: DEMO_SIZE }],
  }),
  size: () => ({ elements: [{ size: 16 }, { size: 24 }, { size: 40 }] }),
};

export function demo(item: SpinnerItem, name: string): Example {
  const shared = SHARED_DEMOS[name];
  if (shared) {
    return shared(item.slug);
  }
  const option = item.options?.find(({ prop }) => prop === name);
  if (!option) {
    throw new Error(`Spinner "${item.slug}" has no demo named "${name}"`);
  }
  return {
    elements: option.values.map((value) => ({
      [option.prop]: value,
      size: DEMO_SIZE,
    })),
  };
}

export function examples(item: SpinnerItem, framework: Framework) {
  const component = componentName(item.slug);

  function preview(customization: Customization) {
    return exampleCode(
      component,
      {
        elements: [customizationProps(item, customization)],
        opacity: customization.opacity,
      },
      framework
    );
  }

  const code: Record<string, Snippet> = {
    preview: preview(initialCustomization(item)),
  };
  const names = [
    ...Object.keys(SHARED_DEMOS),
    ...(item.options ?? []).map(({ prop }) => prop),
  ];
  for (const name of names) {
    code[name] = exampleCode(
      component,
      demo(item, name),
      framework,
      pascalCase(name)
    );
  }
  return { code, preview };
}
