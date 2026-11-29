import {
  BUTTON_BASE,
  type ButtonVariant,
  buttonVariants,
} from "@/components/ui/button-styles";
import { cn } from "@/lib/utils";

const sizes = {
  md: "size-10",
  sm: "size-9",
};

type IconButtonSize = keyof typeof sizes;

type IconButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-label"
> & {
  active?: boolean;
  "aria-label": string;
  children: React.ReactNode;
  rounded?: boolean;
  size?: IconButtonSize;
  variant?: ButtonVariant;
};

export default function IconButton({
  active = false,
  children,
  className,
  rounded = false,
  size = "md",
  variant = "tertiary",
  ...props
}: IconButtonProps) {
  return (
    <button
      className={cn(
        BUTTON_BASE,
        rounded ? "rounded-full" : "rounded-lg",
        sizes[size],
        buttonVariants[variant],
        active && "bg-background text-content",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
