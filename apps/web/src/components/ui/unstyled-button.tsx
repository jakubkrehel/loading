import type { ComponentProps } from "react";

export default function UnstyledButton({
  type = "button",
  ...props
}: ComponentProps<"button">) {
  return <button type={type} {...props} />;
}
