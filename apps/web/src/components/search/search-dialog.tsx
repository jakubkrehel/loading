"use client";

import { CrossCircledIcon, MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { Command, useCommandState } from "cmdk";
import { SPINNERS } from "loading-dev";
import { useRouter } from "next/navigation";
import { type ReactNode, type RefObject, useRef, useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPopup,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import Kbd from "@/components/ui/kbd";
import { LogoMark } from "@/components/ui/logo";
import { ScrollArea, ScrollAreaScrollbar } from "@/components/ui/scroll-area";
import {
  GO_TO_KEY,
  type NavLink,
  SPINNER_NAV,
  TOP_LEVEL_NAV,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";
import SearchFooter from "./search-footer";

const ITEM_CLASSNAME =
  "group flex cursor-pointer select-none items-center gap-1 rounded-xl p-2 text-content text-sm data-[selected=true]:bg-background-hovered";

const GROUP_CLASSNAME =
  "p-1 **:[[cmdk-group-items]]:flex **:[[cmdk-group-items]]:flex-col **:[[cmdk-group-items]]:gap-0.5 **:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-2 **:[[cmdk-group-heading]]:text-content-subtle **:[[cmdk-group-heading]]:text-sm";

export default function SearchDialog({
  onOpenChange,
  open,
  returnFocusRef,
}: {
  onOpenChange: (open: boolean) => void;
  open: boolean;
  returnFocusRef: RefObject<HTMLElement | null>;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const navigating = useRef(false);
  const [query, setQuery] = useState("");

  const navigateTo = (href: string) => {
    navigating.current = true;
    onOpenChange(false);
    router.push(href);
  };

  return (
    <Dialog
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen) {
          setQuery("");
        }
      }}
      open={open}
    >
      <DialogPortal>
        <DialogBackdrop className="fixed inset-0 z-50 bg-backdrop transition-opacity duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <DialogPopup
          className={cn(
            "fixed top-[18%] left-1/2 z-50 w-[calc(100vw-2.5rem)] max-w-180 -translate-x-1/2",
            "overflow-clip rounded-2xl bg-modal outline-hidden",
            "popup-transition shadow-custom"
          )}
          finalFocus={() => {
            if (navigating.current) {
              return false;
            }
            const element = returnFocusRef.current;
            return element?.isConnected ? element : false;
          }}
          initialFocus={() => {
            navigating.current = false;
            return inputRef.current;
          }}
        >
          <DialogTitle className="sr-only">Search spinners</DialogTitle>

          <Command label="Search spinners">
            <div className="flex items-center p-2">
              <div className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg px-2">
                <MagnifyingGlassIcon className="size-4 shrink-0 text-content-subtle" />
                <div className="h-full min-w-0 flex-1">
                  <Command.Input
                    aria-label="Search spinners"
                    className="h-full w-[calc(100%/0.8125)] origin-left scale-[0.8125] bg-transparent text-16 text-content leading-[calc(1.125/0.8125)] outline-none placeholder:text-content-subtle placeholder:opacity-50 sm:w-full sm:scale-100 sm:text-sm"
                    onValueChange={setQuery}
                    placeholder="Search"
                    ref={inputRef}
                    value={query}
                  />
                </div>
              </div>
            </div>
            <div className="h-px w-full bg-border" />

            <ScrollArea.Root className="relative">
              <ScrollArea.Viewport
                render={
                  <Command.List className="h-(--cmdk-list-height) max-h-92 scroll-py-1 transition-[height] duration-150 ease-out" />
                }
              >
                <EmptyRow
                  onClearQuery={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                />

                <Command.Group className={GROUP_CLASSNAME}>
                  {TOP_LEVEL_NAV.map((row) => (
                    <NavRow
                      icon={<LogoMark className="size-3.5" />}
                      key={row.href}
                      onNavigate={navigateTo}
                      row={row}
                    />
                  ))}
                </Command.Group>
                <Command.Separator className="h-px w-full bg-border" />
                {SPINNER_NAV.map(({ items, label }) => (
                  <Command.Group
                    className={GROUP_CLASSNAME}
                    heading={label}
                    key={label}
                  >
                    {items.map((row) => (
                      <NavRow
                        icon={<RowSpinner name={row.spinner} />}
                        key={row.href}
                        onNavigate={navigateTo}
                        row={row}
                      />
                    ))}
                  </Command.Group>
                ))}
              </ScrollArea.Viewport>
              <ScrollAreaScrollbar />
            </ScrollArea.Root>

            <SearchFooter />
          </Command>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}

function NavRow({
  icon,
  onNavigate,
  row,
}: {
  icon: ReactNode;
  onNavigate: (href: string) => void;
  row: NavLink;
}) {
  return (
    <Command.Item
      className={ITEM_CLASSNAME}
      keywords={row.keywords}
      onSelect={() => onNavigate(row.href)}
      value={row.label}
    >
      <span className="flex size-5 flex-none items-center justify-center text-content-subtle transition-colors duration-200 ease-out group-data-[selected=true]:text-content">
        {icon}
      </span>
      <span className="min-w-0 flex-1 truncate px-1 font-semimedium">
        {row.label}
      </span>
      {row.shortcut && (
        <span className="flex flex-none items-center gap-1">
          <Kbd>{GO_TO_KEY}</Kbd>
          <span className="text-2xs text-content-subtle">then</span>
          <Kbd>{row.shortcut}</Kbd>
        </span>
      )}
    </Command.Item>
  );
}

function RowSpinner({ name }: { name: keyof typeof SPINNERS }) {
  const Spinner = SPINNERS[name];

  return (
    <span className="contents [--ld-play-state:paused] group-data-[selected=true]:[--ld-play-state:running]">
      <Spinner size={16} />
    </span>
  );
}

function EmptyRow({ onClearQuery }: { onClearQuery: () => void }) {
  const isEmpty = useCommandState((state) => state.filtered.count === 0);

  if (!isEmpty) {
    return null;
  }

  return (
    <Command.Group className="p-1" forceMount>
      <Command.Item
        className={cn(ITEM_CLASSNAME, "justify-between")}
        forceMount
        onSelect={onClearQuery}
        value="no-results-clear-search"
      >
        <span className="flex items-center gap-2.5">
          <CrossCircledIcon className="size-4 shrink-0 text-content-subtle" />
          <span className="font-semimedium">No results found</span>
        </span>
        <span className="font-semimedium text-content-subtle">
          Clear search
        </span>
      </Command.Item>
    </Command.Group>
  );
}
