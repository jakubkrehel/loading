import type { ButtonHTMLAttributes, ReactNode } from "react";
import { BUTTON_BASE, GHOST_BUTTON } from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export default function Button({ children, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        BUTTON_BASE,
        "h-8 gap-1.5 rounded-lg px-2.5 font-medium text-sm",
        GHOST_BUTTON,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
