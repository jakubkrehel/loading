import { BUTTON_BASE, GHOST_BUTTON } from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

const sizes = {
  md: "size-10 rounded-lg",
  sm: "size-9 rounded-lg",
  xs: "relative size-7 rounded-md after:absolute after:size-9",
};

type IconButtonSize = keyof typeof sizes;

type IconButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-label"
> & {
  active?: boolean;
  "aria-label": string;
  bordered?: boolean;
  children: React.ReactNode;
  rounded?: boolean;
  size?: IconButtonSize;
};

export default function IconButton({
  active = false,
  bordered = false,
  children,
  className,
  rounded = false,
  size = "md",
  ...props
}: IconButtonProps) {
  const pressed = props["aria-pressed"] ?? active;

  return (
    <button
      className={cn(
        BUTTON_BASE,
        sizes[size],
        rounded && "rounded-full",
        bordered && "border border-border",
        GHOST_BUTTON,
        (pressed === true || pressed === "true") &&
          "bg-background text-content",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
