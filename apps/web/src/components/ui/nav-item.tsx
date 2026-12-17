import Link from "next/link";
import type { ReactNode } from "react";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export const NAV_ROW =
  "relative flex w-full items-center rounded-lg px-3 after:absolute after:inset-x-0 after:-inset-y-px after:content-['']";

export function NavItem({
  active = false,
  badge,
  href,
  icon,
  kind = "route",
  label,
}: {
  active?: boolean;
  badge?: ReactNode;
  href: string;
  icon?: ReactNode;
  kind?: "external" | "route";
  label: string;
}) {
  const Component = kind === "external" ? "a" : Link;

  return (
    <Component
      aria-current={active ? "page" : undefined}
      className={cn(
        NAV_ROW,
        "h-8 gap-2",
        active
          ? "bg-background text-content"
          : "text-content-subtle hover-hover:hover:bg-background hover-hover:hover:text-content"
      )}
      href={href}
      {...(kind === "external"
        ? { rel: "noreferrer", target: "_blank" }
        : { prefetch: false })}
    >
      {icon}
      <Text
        as="span"
        className="min-w-0 flex-1"
        size="sm"
        truncate
        weight="semimedium"
      >
        {label}
      </Text>
      {badge}
    </Component>
  );
}
