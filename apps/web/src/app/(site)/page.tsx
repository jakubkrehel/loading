"use client";

import { useState } from "react";
import InstallCommand from "@/components/home/install-command";
import SpinnerCard from "@/components/home/spinner-card";
import Credits from "@/components/sidebar/credits";
import { CardGridDefinitions } from "@/components/spinner-grid";
import { BUTTON_BASE } from "@/components/ui/button-styles";
import Heading from "@/components/ui/heading";
import PageHeader from "@/components/ui/page-header";
import UnstyledButton from "@/components/ui/unstyled-button";
import { SPINNER_GROUPS } from "@/lib/catalog";
import { SITE_DESCRIPTION } from "@/lib/constants";
import { cn } from "@/lib/utils";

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
    <UnstyledButton
      aria-label="Grid"
      aria-pressed={grid}
      className={cn(
        BUTTON_BASE,
        "relative size-7 rounded-md bg-background text-content-subtle shadow-custom after:absolute after:-inset-1"
      )}
      onClick={() => setGrid((current) => !current)}
    >
      <GridIcon />
    </UnstyledButton>
  );

  return (
    <div className="@container flex flex-col gap-6">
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
      <InstallCommand command="npm install loading-dev" />
      <div className="flex flex-col gap-10">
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
