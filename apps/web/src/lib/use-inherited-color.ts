"use client";

import { useEffect, useState } from "react";

export function useInheritedColor() {
  const [color, setColor] = useState<string | null>(null);

  useEffect(() => {
    const theme = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      const root = getComputedStyle(document.documentElement);
      setColor(root.getPropertyValue("--color-content").trim());
    };
    update();
    theme.addEventListener("change", update);
    return () => theme.removeEventListener("change", update);
  }, []);

  return color;
}
