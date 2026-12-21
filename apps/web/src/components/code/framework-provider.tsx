"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import type { Framework } from "@/lib/frameworks";

interface FrameworkContextValue {
  framework: Framework;
  setFramework: (value: Framework) => void;
}

const FrameworkContext = createContext<FrameworkContextValue | null>(null);

export function FrameworkProvider({ children }: { children: ReactNode }) {
  const [framework, setFramework] = useState<Framework>("react");
  return (
    <FrameworkContext.Provider value={{ framework, setFramework }}>
      {children}
    </FrameworkContext.Provider>
  );
}

export function useFramework() {
  const value = useContext(FrameworkContext);
  if (!value) {
    throw new Error("useFramework must be used inside a FrameworkProvider");
  }
  return value;
}
