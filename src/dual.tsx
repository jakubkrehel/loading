import { type Bindings, rotation } from "./bindings";
import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss } from "./easing";
import { renderSpinner } from "./frame";
import { ARC, DUAL_INNER_RADIUS } from "./geometry";
import type { SpinnerProps } from "./types";

export interface DualProps extends SpinnerProps, EasingProps, CapProps {}

const css = `
${rotationCss("dual")}

.ld2-dual-inner {
  animation-direction: reverse;
}

@media (prefers-reduced-motion: reduce) {
  .ld2-dual-inner {
    transform: rotate(180deg);
  }
}
`;

function artwork({ spin, stroke }: Bindings<"spin" | "stroke">) {
  return (
    <svg
      className="ld2-dual-drawing"
      fill="none"
      role="presentation"
      stroke="currentColor"
      {...stroke}
      strokeWidth={ARC.stroke}
      viewBox="0 0 24 24"
    >
      <circle
        {...spin()}
        cx="12"
        cy="12"
        r={ARC.radius}
        strokeDasharray="18 44.8"
      />
      <circle
        {...spin("ld2-dual-inner")}
        cx="12"
        cy="12"
        r={DUAL_INNER_RADIUS}
        strokeDasharray="10 24.6"
      />
    </svg>
  );
}

export const drawing = { name: "dual", css, artwork } as const;

export function Dual({ cap, easing, ...rest }: DualProps) {
  return renderSpinner(drawing, rest, {
    spin: rotation(drawing.name, easing),
    stroke: { strokeLinecap: linecap(cap) },
  });
}
