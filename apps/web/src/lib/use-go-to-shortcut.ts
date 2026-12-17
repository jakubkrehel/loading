"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { isTyping } from "@/lib/keyboard";
import { GO_TO_KEY, TOP_LEVEL_NAV } from "@/lib/navigation";

const SEQUENCE_TIMEOUT_MS = 1000;

export function useGoToShortcut(enabled: boolean) {
  const router = useRouter();

  useEffect(() => {
    if (!enabled) {
      return;
    }
    let deadline = 0;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) {
        return;
      }
      if (isTyping(event.target)) {
        return;
      }
      const key = event.key.toUpperCase();
      if (key === GO_TO_KEY) {
        deadline = event.timeStamp + SEQUENCE_TIMEOUT_MS;
        return;
      }
      if (event.timeStamp >= deadline) {
        return;
      }
      deadline = 0;
      const target = TOP_LEVEL_NAV.find((item) => item.shortcut === key);
      if (target) {
        event.preventDefault();
        router.push(target.href);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [enabled, router]);
}
