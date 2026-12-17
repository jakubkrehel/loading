"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  GridIcon,
  SquareIcon,
  ViewGridIcon,
} from "@radix-ui/react-icons";
import { SPINNERS, type SpinnerName } from "loading-dev";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import PrevNextShortcut from "@/components/spinner-detail/prev-next-shortcut";
import { SpinnerGrid, SpinnerGuides } from "@/components/spinner-grid";
import { Text } from "@/components/ui/text";
import { SPINNER_ITEMS, type SpinnerItem } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import styles from "./preview.module.css";

const FAVORITES: SpinnerName[] = [
  "leap",
  "clock",
  "eclipse",
  "classic",
  "loading",
  "orbit",
  "morph",
  "gather",
  "flip",
];
const ITEMS = [
  ...SPINNER_ITEMS.filter(({ slug }) => FAVORITES.includes(slug)).sort(
    (a, b) => FAVORITES.indexOf(a.slug) - FAVORITES.indexOf(b.slug)
  ),
  ...SPINNER_ITEMS.filter(({ slug }) => !FAVORITES.includes(slug)),
];
const PER_PAGE = FAVORITES.length;

function Drawing({
  item,
  plain,
  size,
}: {
  item: SpinnerItem;
  plain: boolean;
  size: number;
}) {
  const Spinner = SPINNERS[item.slug];
  return (
    <div className="relative flex size-full items-center justify-center">
      {!plain && (
        <div className={styles.paper}>
          <SpinnerGrid />
        </div>
      )}
      <div className={cn("flex shrink-0", !plain && "opacity-55")}>
        <Spinner size={size} />
      </div>
      {!plain && (
        <div className={styles.guides}>
          <SpinnerGuides size={size} slug={item.slug} />
        </div>
      )}
    </div>
  );
}

const control =
  "flex h-10 items-center justify-center gap-1.5 rounded-lg text-content-subtle transition-colors hover-hover:hover:bg-background hover-hover:hover:text-content";

export default function Preview() {
  const params = useSearchParams();
  if (params.has("compare")) {
    return (
      <main className={styles.preview}>
        <div className="grid grid-cols-5 sm:grid-cols-8">
          {SPINNER_ITEMS.map(({ name, slug }) => {
            const Spinner = SPINNERS[slug];
            return (
              <Link
                aria-label={name}
                className="grid size-14 place-items-center sm:size-16"
                href={`/preview?spinner=${slug}`}
                key={slug}
                prefetch={false}
                title={name}
              >
                <Spinner size={24} />
              </Link>
            );
          })}
        </div>
      </main>
    );
  }
  return <Gallery />;
}

function Gallery() {
  const params = useSearchParams();
  const grid = params.has("grid");
  const plain = params.has("plain");
  const count = grid ? Math.ceil(ITEMS.length / PER_PAGE) : ITEMS.length;
  const index = grid
    ? Number(params.get("grid")) - 1
    : ITEMS.findIndex((item) => item.slug === params.get("spinner"));
  const page =
    Number.isInteger(index) && index >= 0 && index < count ? index : 0;
  const start = grid ? page * PER_PAGE : page;
  const selected = ITEMS[start];
  const board = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(0);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let timer: number;
    function reveal() {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), 2000);
    }
    reveal();
    window.addEventListener("pointermove", reveal);
    window.addEventListener("keydown", reveal);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", reveal);
      window.removeEventListener("keydown", reveal);
    };
  }, []);

  useLayoutEffect(() => {
    const element = board.current;
    if (!element) {
      return;
    }
    const measure = () => {
      const height = element.getBoundingClientRect().height;
      setSize(Math.round(height * (grid ? 0.46 / 3 : 0.6)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [grid]);

  const suffix = plain ? "&plain=1" : "";
  const singleHref = (item: SpinnerItem) =>
    `/preview?spinner=${item.slug}${suffix}`;
  const gridHref = (position: number) =>
    `/preview?grid=${position + 1}${suffix}`;
  const href = (position: number) =>
    grid ? gridHref(position) : singleHref(ITEMS[position]);
  const previous = href((page + count - 1) % count);
  const next = href((page + 1) % count);
  const toggle = new URLSearchParams(params);
  if (plain) {
    toggle.delete("plain");
  } else {
    toggle.set("plain", "1");
  }

  return (
    <main className={cn(styles.preview, plain && styles.plain)}>
      <div className={grid ? styles.grid : styles.single} ref={board}>
        {size > 0 &&
          (grid ? (
            Array.from({ length: PER_PAGE }, (_, offset) => {
              const item = ITEMS[(start + offset) % ITEMS.length];
              return (
                <Link
                  aria-label={item.name}
                  className="min-h-0 min-w-0"
                  href={singleHref(item)}
                  key={item.slug}
                >
                  <Drawing item={item} plain={plain} size={size} />
                </Link>
              );
            })
          ) : (
            <Drawing item={selected} plain={plain} size={size} />
          ))}
      </div>
      <nav
        aria-label="Indicator previews"
        className={styles.controls}
        data-idle={idle}
      >
        <PrevNextShortcut next={next} previous={previous} />
        <Link
          aria-label="Previous"
          className={cn(control, "w-9")}
          href={previous}
        >
          <ChevronLeftIcon className="size-4" />
        </Link>
        <div
          aria-live="polite"
          className="flex w-36 items-center justify-center gap-2"
        >
          <Text as="span" size="sm" weight="medium">
            {grid ? "Grid" : selected.name}
          </Text>
          <Text as="span" color="content-subtle" font="mono" size="sm">
            {page + 1}/{count}
          </Text>
        </div>
        <Link aria-label="Next" className={cn(control, "w-9")} href={next}>
          <ChevronRightIcon className="size-4" />
        </Link>
        <Link
          className={cn(control, "px-2")}
          href={
            grid ? singleHref(selected) : gridHref(Math.floor(start / PER_PAGE))
          }
        >
          {grid ? (
            <SquareIcon className="size-4" />
          ) : (
            <ViewGridIcon className="size-4" />
          )}
          <Text as="span" size="sm">
            {grid ? "Single" : "3×3"}
          </Text>
        </Link>
        <Link
          aria-label={plain ? "Show guides" : "Hide guides"}
          className={cn(control, "w-9", !plain && "bg-background text-content")}
          href={`/preview?${toggle}`}
        >
          <GridIcon className="size-4" />
        </Link>
      </nav>
    </main>
  );
}
