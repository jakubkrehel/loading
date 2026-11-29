"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import InterfacesCard from "@/components/sidebar/interfaces-card";
import {
  Dialog,
  DialogClose,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import IconButton from "@/components/ui/icon-button";
import { Logo } from "@/components/ui/logo";
import NavigationMobileIcon from "@/components/ui/navigation-mobile-icon";
import { Text } from "@/components/ui/text";
import { NAV_ITEMS, SOCIAL_LINKS } from "@/lib/navigation";
import { useBreakpointChange } from "@/lib/use-breakpoint-change";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [openedAt, setOpenedAt] = useState(pathname);
  if (pathname !== openedAt) {
    setOpenedAt(pathname);
    setOpen(false);
  }

  useBreakpointChange(() => setOpen(false));

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <header className="flex h-16 items-center justify-between gap-2 px-5 sm:px-6 md:hidden">
        <Logo />
        <DialogTrigger
          render={
            <IconButton
              aria-label="Open navigation"
              className="-mr-2"
              rounded
              variant="ghost"
            >
              <NavigationMobileIcon isExpanded={open} />
            </IconButton>
          }
        />
      </header>

      <DialogPortal keepMounted>
        <DialogPopup className="fixed inset-0 z-50 flex flex-col bg-surface px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] outline-hidden transition-opacity duration-100 ease-out data-closed:opacity-0 data-starting-style:opacity-0 sm:px-6">
          <DialogTitle className="sr-only">Site navigation</DialogTitle>

          <div className="flex h-16 shrink-0 items-center justify-between">
            <Logo />
            <DialogClose
              render={
                <IconButton
                  aria-label="Close navigation"
                  className="-mr-2"
                  rounded
                  variant="ghost"
                >
                  <NavigationMobileIcon isExpanded={open} />
                </IconButton>
              }
            />
          </div>

          <div className="-mx-1 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-1 pb-1">
            <nav className="pb-4">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <DialogClose
                      nativeButton={false}
                      render={
                        <Text
                          aria-current={
                            pathname === item.href ? "page" : undefined
                          }
                          as={Link}
                          className="flex h-12 w-full items-center"
                          color="content"
                          href={item.href}
                          size="xl"
                          weight="medium"
                        >
                          {item.label}
                        </Text>
                      }
                    />
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto border-border border-t pt-4">
              <InterfacesCard className="mb-4" />
              <ul className="flex flex-col">
                {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
                  <li key={label}>
                    <Text
                      as="a"
                      className="flex h-10 w-full items-center gap-3"
                      color="content-subtle"
                      href={href}
                      rel="noreferrer"
                      size="base"
                      target="_blank"
                      weight="medium"
                    >
                      <Icon className="size-5 shrink-0" />
                      {label}
                    </Text>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
