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
function rank({ slug }: SpinnerItem) {
  const index = FAVORITES.indexOf(slug);
  return index < 0 ? FAVORITES.length : index;
}
const ITEMS = [...SPINNER_ITEMS].sort((a, b) => rank(a) - rank(b));
const GRID_SIDE = 3;
const PER_PAGE = GRID_SIDE ** 2;
const tracks = `repeat(${GRID_SIDE}, 1fr)`;
const gridLayout = { gridTemplate: `${tracks} / ${tracks}` };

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
  return <Gallery params={params} />;
}

function useIdleControls() {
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

  return idle;
}

function useBoardSize(grid: boolean) {
  const board = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(0);
  useLayoutEffect(() => {
    const element = board.current;
    if (!element) {
      return;
    }
    const measure = () => {
      const height = element.getBoundingClientRect().height;
      setSize(Math.round(height * (grid ? 0.46 / GRID_SIDE : 0.6)));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [grid]);

  return { board, size };
}

function Gallery({ params }: { params: URLSearchParams }) {
  const grid = params.has("grid");
  const plain = params.has("plain");
  const pageSize = grid ? PER_PAGE : 1;
  const count = Math.ceil(ITEMS.length / pageSize);
  const index = grid
    ? Number(params.get("grid")) - 1
    : ITEMS.findIndex((item) => item.slug === params.get("spinner"));
  const page =
    Number.isInteger(index) && index >= 0 && index < count ? index : 0;
  const start = page * pageSize;
  const selected = ITEMS[start];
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

  const { board, size } = useBoardSize(grid);
  const idle = useIdleControls();
  const items = ITEMS.slice(start, start + pageSize);
  const switchView = grid
    ? singleHref(selected)
    : gridHref(Math.floor(start / PER_PAGE));
  return (
    <main className={cn(styles.preview, plain && styles.plain)}>
      <div
        className={grid ? styles.grid : styles.single}
        ref={board}
        style={grid ? gridLayout : undefined}
      >
        {size > 0 &&
          (grid ? (
            items.map((item) => (
              <Link
                aria-label={item.name}
                className="min-h-0 min-w-0"
                href={singleHref(item)}
                key={item.slug}
              >
                <Drawing item={item} plain={plain} size={size} />
              </Link>
            ))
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
        <Link className={cn(control, "px-2")} href={switchView}>
          {grid ? (
            <SquareIcon className="size-4" />
          ) : (
            <ViewGridIcon className="size-4" />
          )}
          <Text as="span" size="sm">
            {grid ? "Single" : `${GRID_SIDE}×${GRID_SIDE}`}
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
