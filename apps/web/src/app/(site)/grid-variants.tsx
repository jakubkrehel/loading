"use client";

import { useSearchParams } from "next/navigation";
import {
  type ReactNode,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { dashedFrame, gridShade } from "@/components/spinner-grid";
import UnstyledButton from "@/components/ui/unstyled-button";
import { isTyping } from "@/lib/keyboard";
import "./grid-variants.css";

function centerlines(radius: number) {
  const length = radius - 32;
  return (
    <path
      d={`M32 0h${length}M-32 0h-${length}M0 32v${length}M0 -32v-${length}`}
      stroke={gridShade(21)}
      strokeDasharray="4 4"
      strokeDashoffset="-2"
    />
  );
}

const variants = [
  { id: "open", label: "Open", marks: () => null },
  { id: "centerlines", label: "Centerlines", marks: centerlines },
  { id: "dashed", label: "Dashed frame", marks: dashedFrame },
] as const;

export type GridVariant = (typeof variants)[number];

export function useGridVariant() {
  const id = useSearchParams().get("__variant");
  return variants.find((variant) => variant.id === id);
}

const steps: Partial<Record<string, number>> = {
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -1,
};

function Arrow({ path }: { path: string }) {
  return (
    <svg
      aria-hidden
      fill="none"
      height="12"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
      width="12"
    >
      <path d={path} />
    </svg>
  );
}

export function VariantPicker({
  active,
  children,
  onSelect,
}: {
  active: GridVariant["id"];
  children: ReactNode;
  onSelect: () => void;
}) {
  const [hidden, setHidden] = useState(false);
  const list = useRef<HTMLElement>(null);

  function selectVariant(id: string) {
    const url = new URL(window.location.href);
    url.searchParams.set("__variant", id);
    window.history.replaceState(null, "", url);
    onSelect();
  }

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey ||
      isTyping(event.target)
    ) {
      return;
    }
    if (event.key.toLowerCase() === "h" && !event.repeat) {
      setHidden((value) => !value);
      return;
    }
    const step = steps[event.key];
    if (step === undefined) {
      return;
    }
    event.preventDefault();
    const index = variants.findIndex((variant) => variant.id === active);
    selectVariant(
      variants[(index + step + variants.length) % variants.length].id
    );
  });

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const picker = list.current;
    const button = picker?.querySelector<HTMLButtonElement>(
      `[data-variant="${active}"]`
    );
    if (!picker || !button || hidden) {
      return;
    }
    if (picker.contains(document.activeElement)) {
      button.focus({ preventScroll: true });
    }
    picker.scrollTop =
      button.offsetTop - (picker.clientHeight - button.offsetHeight) / 2;
  }, [active, hidden]);

  return (
    <div className="variant-page">
      <div className="variant-layout" data-hidden={hidden || undefined}>
        <nav aria-label="Variants" className="variant-picker" ref={list}>
          <div
            aria-labelledby="variants-emphasis"
            className="variant-picker-group"
            role="group"
          >
            <span className="variant-picker-heading" id="variants-emphasis">
              <Arrow path="M3 3v4a3 3 0 0 0 3 3h7m-3-3 3 3-3 3" />
              Emphasis
            </span>
            {variants.map(({ id, label }) => (
              <UnstyledButton
                aria-pressed={id === active}
                data-variant={id}
                key={id}
                onClick={() => selectVariant(id)}
              >
                {label}
              </UnstyledButton>
            ))}
          </div>
        </nav>
        <div className="variant-picker-select">
          <select
            aria-label="Variant"
            onChange={(event) => selectVariant(event.target.value)}
            value={active}
          >
            <optgroup label="Emphasis">
              {variants.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </optgroup>
          </select>
          <Arrow path="m4 6 4 4 4-4" />
        </div>
        <div className="variant-stage">{children}</div>
      </div>
    </div>
  );
}
