"use client";

import { useState } from "react";
import InstallCommand from "@/components/home/install-command";
import SpinnerCard from "@/components/home/spinner-card";
import Credits from "@/components/sidebar/credits";
import Heading from "@/components/ui/heading";
import IconButton from "@/components/ui/icon-button";
import PageHeader from "@/components/ui/page-header";
import { SPINNER_GROUPS } from "@/lib/catalog";
import { SITE_DESCRIPTION } from "@/lib/constants";

function GridIcon() {
  return (
    <svg
      aria-hidden
      className="size-4.5 fill-none stroke-current"
      strokeLinecap="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <rect height="17" rx="2.25" width="17" x="3.5" y="3.5" />
      {[0, 90, 180, 270].map((angle) => (
        <g
          key={angle}
          transform={`rotate(${angle} 12 12) translate(12 7.75) scale(${angle % 180 === 0 ? 1 : -1} 1)`}
        >
          <path
            className="transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-aria-pressed:translate-y-px group-aria-pressed:rotate-90 group-aria-pressed:scale-y-250"
            d="M0 -4.25V4.25"
            strokeWidth="1.125"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      ))}
    </svg>
  );
}

export default function Home() {
  const [grid, setGrid] = useState(false);

  return (
    <div className="@container relative flex flex-col gap-6">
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
      <IconButton
        aria-label="Grid"
        aria-pressed={grid}
        className="absolute end-0 top-0"
        onClick={() => setGrid(!grid)}
        size="sm"
        type="button"
        variant="tertiary"
      >
        <span className="flex size-full items-center justify-center rounded-[inherit] group-aria-pressed:bg-content group-aria-pressed:text-surface">
          <GridIcon />
        </span>
      </IconButton>
      <InstallCommand command="npm install loading-dev" />
      <div className="flex flex-col gap-10">
        {SPINNER_GROUPS.map(({ items, label }) => (
          <section className="flex flex-col gap-3" key={label}>
            <Heading as="h2" size={5}>
              {label}
            </Heading>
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
