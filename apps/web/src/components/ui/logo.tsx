import { Loading } from "loading-dev";
import {
  LOADING_BLOCK,
  LOADING_SEGMENTS,
  opticalScale,
} from "loading-dev/geometry";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("size-full", className)}
      fill="currentColor"
      viewBox="0 0 15 15"
    >
      {LOADING_SEGMENTS.map(({ x, y }, index) => (
        <path
          d={LOADING_BLOCK}
          key={`${x}-${y}`}
          opacity={index === 0 ? 1 : (index + 2) / 10}
          transform={`translate(${x} ${y})`}
        />
      ))}
    </svg>
  );
}

const restartOnHoverAndFadeOut =
  "absolute inset-0 hidden place-content-center opacity-0 transition-[display,opacity] transition-discrete duration-200 ease-out motion-safe:hover-hover:group-hover:grid motion-safe:hover-hover:group-hover:opacity-100 motion-safe:hover-hover:group-hover:duration-0";

export function Logo({
  className,
  playOnHover = false,
}: {
  className?: string;
  playOnHover?: boolean;
}) {
  return (
    <Link
      aria-label="Home"
      className={cn(
        "group relative grid size-7.5 shrink-0 rounded-sm text-orange *:col-start-1 *:row-start-1",
        className
      )}
      href="/"
    >
      <LogoMark
        className={cn(
          playOnHover &&
            "transition-opacity duration-200 ease-out motion-safe:hover-hover:group-hover:opacity-0 motion-safe:hover-hover:group-hover:duration-0"
        )}
      />
      {playOnHover && (
        <span className={restartOnHoverAndFadeOut}>
          <Loading size={30 / opticalScale("loading")} />
        </span>
      )}
    </Link>
  );
}
