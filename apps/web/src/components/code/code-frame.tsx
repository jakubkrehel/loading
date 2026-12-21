import { type ReactNode, useLayoutEffect, useRef } from "react";
import CopyButton, { type CopyEvent } from "@/components/ui/copy-button";
import SegmentedControl from "@/components/ui/segmented-control";
import { FRAMEWORKS } from "@/lib/frameworks";
import { useFramework } from "./framework-provider";

export function CodeFrameLine({
  children,
  color,
}: {
  children: ReactNode;
  color: string;
}) {
  return (
    <span
      className="ps-12 @max-md:ps-4 -indent-12 @max-md:-indent-4 text-balance whitespace-pre-wrap nth-[-n+2]:pe-8 @max-md:before:hidden [&::before]:indent-0"
      data-line=""
      style={{ color }}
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
      <figcaption className="px-2 pt-2" ref={caption}>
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
      </figcaption>
      <div className="relative">
        <CopyButton
          className="absolute top-7 inset-e-2 @md:top-2"
          event={{
            name: event.name,
            properties: { ...event.properties, format: framework },
          }}
          key={text}
          text={text}
        />
        <pre
          className="tab-size-4 overflow-x-auto overscroll-x-contain px-4 @max-md:px-3 py-3 font-paper-mono text-sm @max-md:text-xs/5 [scrollbar-color:var(--color-content-subtle)_transparent] scrollbar-thin **:font-paper-mono [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-content-subtle [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:h-1"
          key={framework}
        >
          <code className="grid">{children}</code>
        </pre>
      </div>
    </figure>
  );
}
