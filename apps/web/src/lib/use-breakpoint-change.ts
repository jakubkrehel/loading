"use client";

import { useEffect, useEffectEvent } from "react";

export function useBreakpointChange(query: string, onChange: () => void) {
  const handle = useEffectEvent(onChange);

  useEffect(() => {
    const media = window.matchMedia(query);
    media.addEventListener("change", handle);
    return () => media.removeEventListener("change", handle);
  }, [query]);
}
