"use client";

import { type RefObject, useEffect } from "react";
import type { SpinnerOptions } from "@/lib/catalog";

export function usePlaybackRate(
  ref: RefObject<HTMLElement | null>,
  rate: number,
  inContext: boolean,
  options: SpinnerOptions,
  size: number
) {
  useEffect(() => {
    for (const animation of ref.current?.getAnimations({ subtree: true }) ??
      []) {
      animation.updatePlaybackRate(rate);
    }
  }, [ref, rate, inContext, options, size]);
}
