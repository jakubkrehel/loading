"use client";

import { createContext, type ReactNode, useContext } from "react";
import type { SpinnerItem } from "@/lib/catalog";
import { examples } from "@/lib/demos";
import type { Palette } from "@/lib/highlight";
import { useFramework } from "./framework-provider";

type Examples = ReturnType<typeof examples> & {
  colors: Palette;
};

const ExamplesContext = createContext<Examples | null>(null);

export function ExamplesProvider({
  children,
  item,
  colors,
}: {
  children: ReactNode;
  item: SpinnerItem;
  colors: Palette;
}) {
  const { framework } = useFramework();
  return (
    <ExamplesContext.Provider value={{ ...examples(item, framework), colors }}>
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
