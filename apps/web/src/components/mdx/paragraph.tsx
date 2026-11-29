import type { ComponentPropsWithoutRef } from "react";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";

export default function MDXParagraph({
  className,
  ...rest
}: Omit<ComponentPropsWithoutRef<"p">, "color">) {
  return (
    <Text
      className={cn("sm:mx-4", className)}
      color="content-subtle"
      size="base"
      {...rest}
    />
  );
}
