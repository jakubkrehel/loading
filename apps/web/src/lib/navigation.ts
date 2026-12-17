import { GitHubLogoIcon } from "@radix-ui/react-icons";
import type { SpinnerName } from "loading-dev";
import type { ComponentType } from "react";
import MarkdownIcon from "@/icons/markdown-icon";
import NpmIcon from "@/icons/npm-icon";
import { SPINNER_GROUPS } from "@/lib/catalog";

export const GO_TO_KEY = "G";

export interface NavLink {
  href: string;
  isNew?: boolean;
  keywords?: string[];
  label: string;
  shortcut?: string;
}

export interface SpinnerNavLink extends NavLink {
  spinner: SpinnerName;
}

export interface SocialLink {
  href: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
}

export const TOP_LEVEL_NAV: NavLink[] = [
  { href: "/", label: "Overview", shortcut: "O" },
];

export const SPINNER_NAV = SPINNER_GROUPS.map(({ items, label }) => ({
  items: items.map(
    (item): SpinnerNavLink => ({
      href: item.href,
      isNew: item.isNew,
      keywords: [item.slug, label],
      label: item.name,
      spinner: item.slug,
    })
  ),
  label,
}));

export const NAV_GROUPS = [
  { items: TOP_LEVEL_NAV, label: null },
  ...SPINNER_NAV,
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: "https://github.com/jakubkrehel/loading",
    icon: GitHubLogoIcon,
    label: "GitHub",
  },
  {
    href: "https://www.npmjs.com/package/loading-dev",
    icon: NpmIcon,
    label: "npm",
  },
  {
    href: "/llms.txt",
    icon: MarkdownIcon,
    label: "llms.txt",
  },
];
