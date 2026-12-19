import { SPINNERS } from "loading-dev";
import Link from "next/link";
import { NewBadge } from "@/components/new-badge";
import {
  CARD_PREVIEW_SIZE,
  SpinnerGrid,
  SpinnerGuides,
} from "@/components/spinner-grid";
import { Text } from "@/components/ui/text";
import type { SpinnerItem } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export default function SpinnerCard({
  grid,
  item,
}: {
  grid: boolean;
  item: SpinnerItem;
}) {
  const Spinner = SPINNERS[item.slug];

  return (
    <Link
      className="group relative flex @max-[27rem]:aspect-square @min-[27rem]:h-50 min-h-0 @max-[27rem]:box-content [content-visibility:auto] flex-col items-center justify-center overflow-clip rounded-2xl border border-border bg-background-subtle pb-10 transition-colors duration-200 ease-out hover-hover:hover:bg-background"
      href={item.href}
      prefetch={false}
    >
      <div className="relative flex size-full items-center justify-center">
        <div
          className={cn(
            "pointer-events-none absolute inset-1.75 transition-opacity duration-250 ease-out",
            grid ? "will-change-[opacity]" : "opacity-0"
          )}
        >
          <SpinnerGrid expanded />
        </div>
        <div
          className={cn(
            "relative flex",
            grid &&
              "transition-opacity duration-200 group-focus-visible:opacity-55 hover-hover:group-hover:opacity-55"
          )}
        >
          <Spinner size={CARD_PREVIEW_SIZE} />
        </div>
        {grid && (
          <div className="pointer-events-none absolute flex items-center justify-center opacity-0 transition-opacity duration-200 group-focus-visible:opacity-100 hover-hover:group-hover:opacity-100">
            <SpinnerGuides size={CARD_PREVIEW_SIZE} slug={item.slug} />
          </div>
        )}
      </div>
      <span className="absolute inset-x-1 bottom-1 flex h-9 items-center justify-center gap-1.5 rounded-xl bg-modal shadow-custom">
        <Text as="span" color="content-subtle" size="sm" weight="semimedium">
          {item.name}
        </Text>
        {item.isNew && <NewBadge />}
      </span>
    </Link>
  );
}
