import { type ReactNode, useLayoutEffect, useRef } from "react";
import CopyButton, { type CopyEvent } from "@/components/ui/copy-button";
import SegmentedControl from "@/components/ui/segmented-control";
import { FRAMEWORKS } from "@/lib/frameworks";
import { cn } from "@/lib/utils";
import { useFramework } from "./framework-provider";

export function CodeFrameLine({
  children,
  scroll,
}: {
  children: ReactNode;
  scroll: boolean;
}) {
  return (
    <span
      className={cn(
        "@max-md:before:hidden",
        scroll
          ? "min-w-0 overflow-x-auto overscroll-x-contain whitespace-pre scrollbar-thin"
          : "@max-md:ps-4 @max-md:-indent-4 @max-md:text-balance @max-md:whitespace-pre-wrap"
      )}
      data-line=""
    >
      {children}
    </span>
  );
}

export function CodeFrame({
  children,
  event,
  text,
}: {
  children: ReactNode;
  event: CopyEvent;
  text: string;
}) {
  const { framework, setFramework } = useFramework();
  const caption = useRef<HTMLElement>(null);
  const previousTop = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (previousTop.current === null || !caption.current) {
      return;
    }
    const top =
      caption.current.getBoundingClientRect().top - previousTop.current;
    previousTop.current = null;
    if (top) {
      window.scrollBy({ behavior: "instant", top });
    }
  }, [framework]);

  return (
    <figure className="@container w-full">
      <figcaption
        className="flex items-center justify-between gap-2 px-2 pt-2"
        ref={caption}
      >
        <div className="min-w-0 flex-1 max-w-80">
          <SegmentedControl
            label="Framework"
            onValueChange={(next) => {
              previousTop.current =
                caption.current?.getBoundingClientRect().top ?? null;
              setFramework(next);
            }}
            options={FRAMEWORKS}
            value={framework}
          />
        </div>
        <CopyButton
          event={{
            name: event.name,
            properties: { ...event.properties, format: framework },
          }}
          text={text}
        />
      </figcaption>
      <pre
        className={cn(
          "tab-size-4 overflow-x-auto overscroll-x-contain px-4 @max-md:px-3 py-3 font-paper-mono text-sm @max-md:text-xs/5 [scrollbar-color:var(--color-content-subtle)_transparent] scrollbar-thin **:font-paper-mono [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-content-subtle [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:size-1",
          framework === "html" &&
            "max-h-60 whitespace-pre-wrap wrap-anywhere @md:[&_[data-line]]:ps-8 @md:[&_[data-line]]:-indent-8 @md:[&_[data-line]::before]:indent-0"
        )}
        key={framework}
      >
        <code className="grid">{children}</code>
      </pre>
    </figure>
  );
}
