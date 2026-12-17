"use client";

import { lazy, type ReactNode, Suspense, useEffect, useState } from "react";
import { SearchContext } from "@/components/search/search-context";
import { Dialog, DialogPortal } from "@/components/ui/dialog";
import { useGoToShortcut } from "@/lib/use-go-to-shortcut";

const SearchDialog = lazy(() => import("./search-dialog"));

export default function SearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.key?.toLowerCase() === "k" &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault();
        if (!event.repeat) {
          setOpen((current) => !current);
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useGoToShortcut(!open);

  return (
    <SearchContext.Provider
      value={{ isSearchOpen: open, openSearch: () => setOpen(true) }}
    >
      {children}
      <Dialog onOpenChange={setOpen} open={open}>
        <DialogPortal>
          <Suspense fallback={null}>
            <SearchDialog onClose={() => setOpen(false)} />
          </Suspense>
        </DialogPortal>
      </Dialog>
    </SearchContext.Provider>
  );
}
