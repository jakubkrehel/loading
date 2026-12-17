"use client";

import { useEffect, useState } from "react";
import { NAV_ROW } from "@/components/ui/nav-item";
import { Text } from "@/components/ui/text";
import { PROSE_SECTION_ID } from "@/lib/constants";
import type { DocumentHeading } from "@/lib/spinner-markdown";
import { cn } from "@/lib/utils";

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
        "h-8 transition-colors duration-200 ease-out",
        visible
          ? "text-content"
          : "text-content-subtle hover-hover:hover:text-content"
      )}
      href={`#${item.id}`}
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
  const [{ first, last }, setRange] = useState({ first: -1, last: -1 });

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    const headings = items.map(({ id }) => document.getElementById(id));
    const prose = document.getElementById(PROSE_SECTION_ID);
    const content = document.getElementById("content");

    function update() {
      if (!desktop.matches) {
        return;
      }

      let start = -1;
      let end = -1;
      let bottom = prose?.getBoundingClientRect().bottom ?? Infinity;
      for (let i = headings.length - 1; i >= 0 && bottom > 0; i--) {
        const heading = headings[i];
        if (!heading) {
          continue;
        }
        bottom = heading.getBoundingClientRect().top;
        if (bottom < window.innerHeight) {
          start = i;
          if (end === -1) {
            end = i;
          }
        }
      }
      setRange((current) =>
        current.first === start && current.last === end
          ? current
          : { first: start, last: end }
      );
    }

    const observer = new ResizeObserver(update);
    if (content) {
      observer.observe(content);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label="On this page">
      <ul className="flex flex-col gap-0.5">
        {items.map((item, index) => {
          const visible = index >= first && index <= last;
          return (
            <li
              className={cn(
                "relative transition-colors duration-200 ease-out",
                visible && "bg-background",
                visible &&
                  index !== last &&
                  "after:absolute after:inset-x-0 after:top-full after:h-0.5 after:bg-background",
                index === first && "rounded-t-lg",
                index === last && "rounded-b-lg"
              )}
              key={item.id}
            >
              <TocLink
                current={first === index}
                item={item}
                visible={visible}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
