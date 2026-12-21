import { type Bindings, rotation } from "./bindings";
import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss } from "./easing";
import { renderSpinner } from "./frame";
import { ARC } from "./geometry";
import type { SpinnerProps } from "./types";

export interface RingProps extends SpinnerProps, EasingProps, CapProps {}

const css = `
${rotationCss("ring")}
`;

function artwork({ spin, stroke }: Bindings<"spin" | "stroke">) {
  return (
    <svg
      className="ld2-ring-drawing"
      fill="none"
      role="presentation"
      viewBox="0 0 24 24"
    >
      <circle
        cx="12"
        cy="12"
        opacity="0.2"
        r={ARC.radius}
        stroke="currentColor"
        strokeWidth={ARC.stroke}
      />
      <circle
        {...spin()}
        cx="12"
        cy="12"
        r={ARC.radius}
        stroke="currentColor"
        strokeDasharray="16 46.8"
        {...stroke}
        strokeWidth={ARC.stroke}
      />
    </svg>
  );
}

export const drawing = { name: "ring", css, artwork } as const;

export function Ring({ cap, easing, ...rest }: RingProps) {
  return renderSpinner(drawing, rest, {
    spin: rotation(drawing.name, easing),
    stroke: { strokeLinecap: linecap(cap) },
  });
}
