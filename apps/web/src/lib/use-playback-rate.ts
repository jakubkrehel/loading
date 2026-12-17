"use client";

import { useEffect, useRef } from "react";

export function usePlaybackRate(rate: number) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) {
      return;
    }
    for (const animation of element.getAnimations({ subtree: true })) {
      animation.updatePlaybackRate(rate);
    }

    if (rate === 1) {
      return;
    }
    function onStart(event: AnimationEvent) {
      if (event.target instanceof Element) {
        for (const animation of event.target.getAnimations()) {
          animation.updatePlaybackRate(rate);
        }
      }
    }
    element.addEventListener("animationstart", onStart);
    return () => element.removeEventListener("animationstart", onStart);
  }, [rate]);

  return stage;
}
