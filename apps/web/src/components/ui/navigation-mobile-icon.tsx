import { cn } from "@/lib/utils";

const LINE =
  "absolute h-0.5 w-4 bg-content transition-transform duration-150 ease-[cubic-bezier(0.31,0.05,0.43,1.02)]";

export default function NavigationMobileIcon({
  isExpanded,
}: {
  isExpanded: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className="relative flex size-6 items-center justify-center"
    >
      <span
        className={cn(
          LINE,
          isExpanded ? "rotate-48 scale-x-110" : "-translate-y-1"
        )}
      />
      <span
        className={cn(
          LINE,
          isExpanded ? "-rotate-48 scale-x-110" : "translate-y-1"
        )}
      />
    </span>
  );
}
