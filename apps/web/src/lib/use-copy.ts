"use client";

import { useEffect, useRef, useState } from "react";

type CopyStatus = "copied" | "failed" | "idle";

const RESET_DELAY_MS = 2000;

const FAILED_MESSAGE = "Unable to copy. Select the text and copy it manually.";

export function useCopy(copiedMessage: string) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    },
    []
  );

  async function copy(text: string | (() => Promise<string>)) {
    let next: CopyStatus = "copied";
    try {
      if (typeof text === "string") {
        await navigator.clipboard.writeText(text);
      } else if (
        typeof ClipboardItem === "undefined" ||
        typeof navigator.clipboard.write !== "function"
      ) {
        await navigator.clipboard.writeText(await text());
      } else {
        const content = text().then(
          (value) => new Blob([value], { type: "text/plain" })
        );
        await navigator.clipboard.write([
          new ClipboardItem({ "text/plain": content }),
        ]);
      }
    } catch {
      next = "failed";
    }
    setStatus(next);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(
      () => setStatus("idle"),
      RESET_DELAY_MS
    );
    return next === "copied";
  }

  const announcement = {
    copied: copiedMessage,
    failed: FAILED_MESSAGE,
    idle: "",
  }[status];

  return { announcement, copy, status };
}
