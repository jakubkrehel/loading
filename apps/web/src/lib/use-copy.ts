"use client";

import { useEffect, useRef, useState } from "react";

type CopyStatus = "copied" | "failed" | "idle";
type CopySource = string | ((signal: AbortSignal) => Promise<string>);

const RESET_DELAY_MS = 2000;

const FAILED_MESSAGE = "Unable to copy. Select the text and copy it manually.";

let pendingCopy: AbortController | null = null;

async function writeItem(content: Promise<Blob>) {
  await navigator.clipboard.write([
    new ClipboardItem({ "text/plain": content }),
  ]);
}

async function writeClipboard(source: CopySource, signal: AbortSignal) {
  const { clipboard } = navigator;
  if (!clipboard) {
    throw new Error("Clipboard unavailable");
  }
  if (typeof source === "string") {
    return clipboard.writeText(source);
  }

  const text = source(signal).then((value) => {
    signal.throwIfAborted();
    return value;
  });
  if (
    typeof ClipboardItem === "undefined" ||
    typeof clipboard.write !== "function"
  ) {
    return clipboard.writeText(await text);
  }

  const content = text.then(
    (value) => new Blob([value], { type: "text/plain" })
  );
  await Promise.all([content, writeItem(content)]);
}

export function useCopy(copiedMessage: string) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timeoutRef = useRef<number | null>(null);
  const request = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      request.current?.abort();
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    },
    []
  );

  async function copy(source: CopySource) {
    pendingCopy?.abort();
    const controller = new AbortController();
    pendingCopy = controller;
    request.current = controller;
    setStatus("idle");
    let next: CopyStatus = "copied";
    try {
      await writeClipboard(source, controller.signal);
    } catch {
      next = "failed";
    }
    if (pendingCopy === controller) {
      pendingCopy = null;
    }
    if (controller.signal.aborted) {
      return false;
    }
    if (next === "failed") {
      controller.abort();
    }
    request.current = null;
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
