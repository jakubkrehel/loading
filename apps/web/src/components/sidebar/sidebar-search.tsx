"use client";

import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { useSearchContext } from "@/components/search/search-context";
import { FIELD_BUTTON } from "@/components/ui/button-styles";
import Kbd from "@/components/ui/kbd";
import UnstyledButton from "@/components/ui/unstyled-button";
import { useKeysPressed } from "@/lib/use-keys-pressed";
import { cn } from "@/lib/utils";

function preloadSearch() {
  import("@/components/search/search-dialog");
}

const SHORTCUT_KEYS = ["meta", "k"] as const;

function SearchShortcutHint({ enabled }: { enabled: boolean }) {
  const pressed = useKeysPressed(SHORTCUT_KEYS, enabled);

  return (
    <span aria-hidden className="flex items-center gap-0.5">
      <Kbd className="pt-hairline" pressed={pressed.meta}>
        ⌘
      </Kbd>
      <Kbd pressed={pressed.k}>K</Kbd>
    </span>
  );
}

export default function SidebarSearch() {
  const { isSearchOpen, openSearch } = useSearchContext();

  return (
    <UnstyledButton
      aria-keyshortcuts="Meta+K Control+K"
      className={cn(
        FIELD_BUTTON,
        "border-transparent bg-surface pe-1.5 ps-2 shadow-custom hover-hover:hover:bg-background"
      )}
      onClick={openSearch}
      onFocus={preloadSearch}
      onPointerEnter={preloadSearch}
    >
      <MagnifyingGlassIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-content-subtle"
      />
      <span className="min-w-0 flex-1 truncate font-semimedium text-content-subtle text-sm">
        Search
      </span>
      <SearchShortcutHint enabled={!isSearchOpen} />
    </UnstyledButton>
  );
}
