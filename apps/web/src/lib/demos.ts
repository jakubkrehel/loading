import { SPINNER_MOTION, type SpinnerName } from "loading-dev";
import type { SpinnerItem } from "@/lib/catalog";
import {
  componentName,
  type ElementProps,
  exampleCode,
  pascalCase,
} from "@/lib/code";
import { initialCustomization, snippet } from "@/lib/customization";
import type { Framework } from "@/lib/frameworks";
import { htmlExample } from "@/lib/html";
import html from "../../build/html.json";

const DEMO_SIZE = 32;

const SHARED_DEMOS: Record<string, (slug: SpinnerName) => ElementProps[]> = {
  "class-name": () => [{ className: "opacity-40", size: DEMO_SIZE }],
  color: () => [{ color: "#f97316", size: DEMO_SIZE }],
  duration: (slug) => [{ duration: SPINNER_MOTION[slug] * 2, size: DEMO_SIZE }],
  "play-state": () => [{ playState: "paused", size: DEMO_SIZE }],
  size: () => [{ size: 16 }, { size: 24 }, { size: 40 }],
};

export function liveExample(item: SpinnerItem) {
  const initial = initialCustomization(item);
  const artwork = html[item.slug];
  return {
    artwork,
    code: (framework: Framework) => snippet(item, initial, framework, artwork),
  };
}

export function demoElements(item: SpinnerItem, demo: string): ElementProps[] {
  const shared = SHARED_DEMOS[demo];
  if (shared) {
    return shared(item.slug);
  }
  const option = item.options?.find(({ prop }) => prop === demo);
  if (!option) {
    throw new Error(`Spinner "${item.slug}" has no demo named "${demo}"`);
  }
  return option.values.map(({ value }) => ({
    [option.prop]: value,
    size: DEMO_SIZE,
  }));
}

export function demoCode(
  item: SpinnerItem,
  demo: string,
  framework: Framework = "react",
  elements = demoElements(item, demo)
): string {
  if (framework === "html") {
    return htmlExample(html[item.slug], elements);
  }
  return exampleCode(
    componentName(item.slug),
    pascalCase(demo),
    elements,
    framework
  );
}
