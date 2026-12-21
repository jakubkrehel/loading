"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import type { SpinnerItem } from "@/lib/catalog";
import { examples } from "@/lib/demos";
import type { Framework } from "@/lib/frameworks";
import type { Highlights } from "@/lib/highlight";
import type { HtmlArtwork } from "@/lib/html";
import { useFramework } from "./framework-provider";

type Examples = ReturnType<typeof examples> & {
  highlights?: Highlights;
};

const ExamplesContext = createContext<Examples | null>(null);

export function ExamplesProvider({
  artwork,
  children,
  item,
  react,
}: {
  artwork: HtmlArtwork;
  children: ReactNode;
  item: SpinnerItem;
  react: Highlights;
}) {
  const { framework } = useFramework();
  const [cache, setCache] = useState<Partial<Record<Framework, Highlights>>>(
    {}
  );
  const highlights = framework === "react" ? react : cache[framework];

  useEffect(() => {
    if (highlights) {
      return;
    }
    const controller = new AbortController();
    async function load() {
      const response = await fetch(`${item.href}/highlights/${framework}`, {
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`Highlight request failed (${response.status})`);
      }
      const colors: Highlights = await response.json();
      setCache((previous) => ({ ...previous, [framework]: colors }));
    }
    load().catch((error: unknown) => {
      if (!controller.signal.aborted) {
        console.warn(`Unable to highlight ${framework} examples`, error);
      }
    });
    return () => controller.abort();
  }, [framework, highlights, item.href]);

  return (
    <ExamplesContext.Provider
      value={{ ...examples(item, framework, artwork), highlights }}
    >
      {children}
    </ExamplesContext.Provider>
  );
}

export function useExamples() {
  const value = useContext(ExamplesContext);
  if (!value) {
    throw new Error("useExamples must be used inside an ExamplesProvider");
  }
  return value;
}
