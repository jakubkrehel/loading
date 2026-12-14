"use client";

import { m } from "motion/react";
import { useEffect, useState } from "react";
import { NAV_ROW } from "@/components/ui/nav-item";
import { Text } from "@/components/ui/text";
import { PROSE_SECTION_ID } from "@/lib/constants";
import type { DocumentHeading } from "@/lib/spinner-markdown";
import { cn } from "@/lib/utils";

const ROW_HEIGHT_REM = 2;
const ROW_GAP_REM = 0.125;

const HIGHLIGHT_SPRING = {
  damping: 80,
  mass: 2,
  stiffness: 800,
  type: "spring" as const,
};

function sameIndexes(a: number[], b: number[]) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function TocLink({
  current,
  item,
  visible,
}: {
  current: boolean;
  item: DocumentHeading;
  visible: boolean;
}) {
  return (
    <a
      aria-current={current ? "location" : undefined}
      className={cn(
        NAV_ROW,
        "transition-colors duration-200 ease-out",
        visible
          ? "text-content"
          : "text-content-subtle hover-hover:hover:text-content"
      )}
      href={`#${item.id}`}
      style={{ height: `${ROW_HEIGHT_REM}rem` }}
    >
      <Text
        as="span"
        className="min-w-0 flex-1"
        size="sm"
        truncate
        weight="semimedium"
      >
        {item.label}
      </Text>
    </a>
  );
}

export default function Toc({ items }: { items: DocumentHeading[] }) {
  const [visible, setVisible] = useState<number[]>([]);

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    const desktop = window.matchMedia("(min-width: 80rem)");
    const targets = items.flatMap(({ id }, index) => {
      const element = document.getElementById(id);
      return element ? [{ element, index }] : [];
    });
    const prose = document.getElementById(PROSE_SECTION_ID);
    let frame = 0;

    function update() {
      frame = 0;
      const next: number[] = [];
      let bottom = prose?.getBoundingClientRect().bottom ?? Infinity;
      for (let i = targets.length - 1; i >= 0; i--) {
        const { element, index } = targets[i];
        const top = element.getBoundingClientRect().top;
        if (bottom > 0 && top < window.innerHeight) {
          next.unshift(index);
        }
        bottom = top;
      }
      setVisible((previous) => (sameIndexes(previous, next) ? previous : next));
    }

    function schedule() {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    }

    function stop() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }

    function sync() {
      if (!desktop.matches) {
        stop();
        return;
      }
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
    }

    sync();
    desktop.addEventListener("change", sync);
    return () => {
      stop();
      desktop.removeEventListener("change", sync);
    };
  }, [items]);

  const [first] = visible;
  const last = visible.at(-1);
  const highlight =
    first === undefined || last === undefined
      ? null
      : {
          height: `${(last - first + 1) * ROW_HEIGHT_REM + (last - first) * ROW_GAP_REM}rem`,
          y: `${first * (ROW_HEIGHT_REM + ROW_GAP_REM)}rem`,
        };

  return (
    <nav aria-label="On this page">
      <ul
        className="relative isolate flex flex-col"
        style={{ gap: `${ROW_GAP_REM}rem` }}
      >
        {highlight && (
          <m.div
            animate={highlight}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-1 rounded-lg bg-background"
            initial={false}
            transition={HIGHLIGHT_SPRING}
          />
        )}
        {items.map((item, index) => (
          <li key={item.id}>
            <TocLink
              current={first === index}
              item={item}
              visible={visible.includes(index)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
