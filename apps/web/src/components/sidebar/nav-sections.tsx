"use client";

import { usePathname } from "next/navigation";
import { NewBadge } from "@/components/new-badge";
import { NavItem } from "@/components/ui/nav-item";
import { Text } from "@/components/ui/text";
import { NAV_GROUPS } from "@/lib/navigation";

export default function NavSections() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="flex flex-col gap-5 px-4 text-content-subtle/60 contrast-more:text-content"
    >
      {NAV_GROUPS.map(({ items, label }) => (
        <div className="flex flex-col gap-0.5" key={label ?? "overview"}>
          {label && (
            <Text
              as="h2"
              className="mx-3 flex h-8 items-center"
              size="sm"
              weight="medium"
            >
              {label}
            </Text>
          )}
          {items.map((item) => (
            <NavItem
              active={pathname === item.href}
              badge={item.isNew && <NewBadge />}
              href={item.href}
              key={item.href}
              label={item.label}
            />
          ))}
        </div>
      ))}
    </nav>
  );
}
