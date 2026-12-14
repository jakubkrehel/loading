import type { ReactNode } from "react";

export default function AnimatedIcon({
  active,
  activeIcon,
  idleIcon,
}: {
  active: boolean;
  activeIcon: ReactNode;
  idleIcon: ReactNode;
}) {
  return (
    <span aria-hidden="true" className="icon-swap">
      <span data-hidden={active}>{idleIcon}</span>
      <span data-hidden={!active}>{activeIcon}</span>
    </span>
  );
}
