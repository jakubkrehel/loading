import { CheckCircledIcon, Link2Icon } from "@radix-ui/react-icons";
import type { ReactNode } from "react";
import AnimatedIcon from "@/components/ui/animated-icon";

export default function AnchorLink({
  children,
  copied,
  id,
  onCopy,
}: {
  children: ReactNode;
  copied: boolean;
  id: string;
  onCopy: (text: string) => void;
}) {
  return (
    <a
      className="group relative -ms-7 block ps-7 before:absolute before:-inset-1 before:content-['']"
      href={`#${id}`}
      onClick={() =>
        onCopy(`${window.location.origin}${window.location.pathname}#${id}`)
      }
    >
      <span className="absolute top-1/2 inset-s-0 flex size-6 -translate-y-1/2 items-center justify-center opacity-0 transition-opacity duration-200 ease-out group-focus-visible:opacity-100 hover-hover:group-hover:opacity-100">
        <AnimatedIcon
          active={copied}
          activeIcon={
            <CheckCircledIcon className="size-4 text-content-subtle" />
          }
          idleIcon={<Link2Icon className="mb-px size-4 text-content-subtle" />}
        />
      </span>
      {children}
    </a>
  );
}
