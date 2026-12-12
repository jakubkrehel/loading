"use client";

import {
  ButtonIcon,
  ChevronLeftIcon,
  PauseIcon,
  PlayIcon,
} from "@radix-ui/react-icons";
import { SPINNER_MOTION, SPINNERS } from "loading-dev";
import { type ReactNode, useRef, useState } from "react";
import AnimatedIcon from "@/components/ui/animated-icon";
import IconButton from "@/components/ui/icon-button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import UnstyledButton from "@/components/ui/unstyled-button";
import type { ElementProps } from "@/lib/code";
import { PREVIEW_SECTION_ID } from "@/lib/constants";
import { customizationProps } from "@/lib/customization";
import { usePlaybackRate } from "@/lib/use-playback-rate";
import { cn } from "@/lib/utils";
import ContextStage from "./context-stage";
import CustomizePanel from "./customize-panel";
import { useCustomization } from "./spinner-customization";

const CUSTOMIZE_PANEL_ID = "customize-panel";

function DrawerHandle({
  onToggle,
  open,
}: {
  onToggle: () => void;
  open: boolean;
}) {
  const label = open ? "Hide customization" : "Show customization";

  return (
    <Tooltip trackCursorAxis="y">
      <TooltipTrigger
        render={
          <UnstyledButton
            aria-controls={CUSTOMIZE_PANEL_ID}
            aria-expanded={open}
            aria-label={label}
            className={cn(
              "relative z-10 -me-1 -ms-5 hidden h-full w-9 shrink-0 cursor-pointer items-center justify-end pe-1.5 text-content-subtle transition-[color,translate] duration-[200ms,300ms] ease-out hover-hover:hover:text-content sm:flex",
              !open && "sm:translate-x-60 sm:rtl:-translate-x-60"
            )}
            onClick={onToggle}
          >
            <ChevronLeftIcon
              className={cn(
                "size-4 transition-[rotate] duration-200 ease-out",
                open ? "rotate-180" : "rotate-0"
              )}
            />
          </UnstyledButton>
        }
      />
      <TooltipContent side="left">{label}</TooltipContent>
    </Tooltip>
  );
}

function CustomizeDrawer({
  children,
  open,
}: {
  children: ReactNode;
  open: boolean;
}) {
  return (
    <div
      className={cn(
        "shrink-0 overflow-hidden transition-[opacity,visibility] duration-300 ease-out max-sm:w-full sm:h-full sm:w-60 *:transition-transform *:duration-300 *:ease-out",
        !open &&
          "sm:invisible sm:opacity-0 sm:*:translate-x-full sm:rtl:*:-translate-x-full"
      )}
      id={CUSTOMIZE_PANEL_ID}
    >
      {children}
    </div>
  );
}

export default function SpinnerPreview() {
  const [customizeOpen, setCustomizeOpen] = useState(true);
  const [inContext, setInContext] = useState(false);
  const { customization, item, paused, togglePaused } = useCustomization();
  const Spinner = SPINNERS[item.slug];
  const playLabel = paused ? "Play animation" : "Pause animation";
  const contextLabel = inContext ? "Show on its own" : "Show in context";
  const stage = useRef<HTMLDivElement>(null);
  const { duration: _duration, ...customized } = customizationProps(
    item,
    customization
  );
  const props: ElementProps = {
    ...customized,
    playState: paused ? "paused" : undefined,
  };
  const spinner = (size: number) => (
    <span
      className="flex shrink-0"
      style={{ opacity: `${customization.opacity}%` }}
    >
      <Spinner {...props} size={size} />
    </span>
  );
  usePlaybackRate(stage, SPINNER_MOTION[item.slug] / customization.speedMs);

  return (
    <section
      className="flex w-full flex-col rounded-2xl border border-border bg-surface p-1 sm:h-100 sm:flex-row"
      id={PREVIEW_SECTION_ID}
    >
      <div
        className={cn(
          "flex min-h-64 min-w-0 flex-1 flex-col items-center px-4 pt-13 pb-2 transition-transform duration-300 ease-out",
          !customizeOpen && "sm:-mx-30 sm:translate-x-30 sm:rtl:-translate-x-30"
        )}
      >
        <div
          className="flex min-h-0 w-full flex-1 items-center justify-center"
          ref={stage}
        >
          {inContext ? (
            <ContextStage spinner={spinner} />
          ) : (
            spinner(customization.size)
          )}
        </div>
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger
              render={
                <IconButton
                  aria-label={playLabel}
                  onClick={togglePaused}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  <AnimatedIcon
                    active={paused}
                    activeIcon={
                      <PlayIcon className="size-4.5 will-change-transform" />
                    }
                    idleIcon={
                      <PauseIcon className="size-4.5 will-change-transform" />
                    }
                  />
                </IconButton>
              }
            />
            <TooltipContent>{playLabel}</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <IconButton
                  active={inContext}
                  aria-label={contextLabel}
                  onClick={() => setInContext((value) => !value)}
                  size="sm"
                  type="button"
                  variant="ghost"
                >
                  <ButtonIcon className="size-4.5" />
                </IconButton>
              }
            />
            <TooltipContent>{contextLabel}</TooltipContent>
          </Tooltip>
        </div>
      </div>
      <DrawerHandle
        onToggle={() => setCustomizeOpen((value) => !value)}
        open={customizeOpen}
      />
      <CustomizeDrawer open={customizeOpen}>
        <CustomizePanel className="max-sm:mt-1" sizeDisabled={inContext} />
      </CustomizeDrawer>
    </section>
  );
}
