"use client";

import { PLAY_STATE_VAR } from "loading-dev";
import { useState } from "react";
import InstallCommand from "@/components/home/install-command";
import SpinnerCard from "@/components/home/spinner-card";
import Credits from "@/components/sidebar/credits";
import { CardGridDefinitions } from "@/components/spinner-grid";
import Heading from "@/components/ui/heading";
import IconButton from "@/components/ui/icon-button";
import PageHeader from "@/components/ui/page-header";
import { SPINNER_GROUPS } from "@/lib/catalog";
import { DOMAIN, SITE_DESCRIPTION } from "@/lib/constants";

function observePreviews(groups: HTMLDivElement | null) {
  if (!groups || typeof IntersectionObserver === "undefined") {
    return;
  }

  const cards = groups.querySelectorAll("a");
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (target instanceof HTMLAnchorElement) {
          target.style.setProperty(
            PLAY_STATE_VAR,
            isIntersecting ? null : "paused"
          );
        }
      }
    },
    { rootMargin: "200px 0px" }
  );

  for (const card of cards) {
    observer.observe(card);
  }

  return () => {
    observer.disconnect();
    observer.takeRecords();
    for (const card of cards) {
      card.style.removeProperty(PLAY_STATE_VAR);
    }
  };
}

function GridIcon() {
  return (
    <svg
      aria-hidden
      className="size-4 fill-none stroke-current"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <rect height="18" rx="2.5" width="18" x="3" y="3" />
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 12 12)`}>
          <path
            className="transition-transform duration-250 ease-in-out group-aria-pressed:translate-y-1/8"
            d="M3 12H21"
          />
        </g>
      ))}
    </svg>
  );
}

export default function Home() {
  const [grid, setGrid] = useState(false);
  const gridToggle = (
    <IconButton
      aria-label="Grid"
      aria-pressed={grid}
      bordered
      onClick={() => setGrid((current) => !current)}
      size="xs"
      type="button"
    >
      <GridIcon />
    </IconButton>
  );

  return (
    <div className="@container flex flex-col gap-6">
      <link href={DOMAIN} rel="canonical" />
      <CardGridDefinitions />
      <PageHeader
        description={SITE_DESCRIPTION}
        title={
          <>
            Loading,
            <br />
            <span className="opacity-50">made beautiful.</span>
          </>
        }
      />
      <InstallCommand />
      <div className="flex flex-col gap-10" ref={observePreviews}>
        {SPINNER_GROUPS.map(({ items, label }, index) => (
          <section className="flex flex-col gap-3" key={label}>
            <div className="flex items-center justify-between">
              <Heading as="h2" size={5}>
                {label}
              </Heading>
              {index === 0 && gridToggle}
            </div>
            <div className="grid grid-cols-2 gap-2 @min-[27rem]:grid-cols-3">
              {items.map((item) => (
                <SpinnerCard grid={grid} item={item} key={item.slug} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <Credits className="px-0 pb-0 md:hidden" />
    </div>
  );
}
