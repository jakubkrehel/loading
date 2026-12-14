"use client";

import { CheckCircledIcon, CopyIcon } from "@radix-ui/react-icons";
import { track } from "@vercel/analytics";
import AnimatedIcon from "@/components/ui/animated-icon";
import { BUTTON_BASE } from "@/components/ui/button-styles";
import CopyAnnouncement from "@/components/ui/copy-announcement";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

export interface CopyEvent {
  name: string;
  properties?: Record<string, boolean | number | string>;
}

const sizes = {
  lg: "relative size-10 rounded-xl",
  sm: "size-7 rounded-md",
};

export default function CopyButton({
  className,
  event,
  size = "sm",
  text,
}: {
  className?: string;
  event?: CopyEvent;
  size?: keyof typeof sizes;
  text: string;
}) {
  const { announcement, copy, status } = useCopy("Copied");
  const copied = status === "copied";

  return (
    <button
      aria-label={announcement || "Copy to clipboard"}
      className={cn(
        BUTTON_BASE,
        sizes[size],
        "hover-hover:hover:bg-background-hovered",
        className
      )}
      onClick={async () => {
        if ((await copy(text)) && event) {
          track(event.name, event.properties);
        }
      }}
      type="button"
    >
      <AnimatedIcon
        active={copied}
        activeIcon={<CheckCircledIcon className="size-4 text-content-subtle" />}
        idleIcon={
          <CopyIcon className="size-4 text-content-subtle transition-colors duration-200 ease-out hover-hover:group-hover:text-content" />
        }
      />
      {status === "failed" && (
        <span
          aria-hidden="true"
          className="absolute top-full inset-e-0 z-10 w-max max-w-56 rounded-lg bg-modal p-2 text-sm text-content shadow-custom"
        >
          {announcement}
        </span>
      )}
      <CopyAnnouncement>{announcement}</CopyAnnouncement>
    </button>
  );
}
