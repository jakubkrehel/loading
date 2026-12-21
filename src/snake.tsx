import { type Bindings, rotation } from "./bindings";
import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss } from "./easing";
import { SpinnerFrame } from "./frame";
import { ARC } from "./geometry";
import { animation } from "./motion";
import type { SpinnerProps } from "./types";

export interface SnakeProps extends SpinnerProps, EasingProps, CapProps {}

const css = `
${rotationCss("snake")}

.ld2-snake-dash {
  ${animation("snake", "ld2-snake-stretch", "ease-in-out")}
}

@keyframes ld2-snake-stretch {
  0% {
    stroke-dasharray: 2 98;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 72 28;
    stroke-dashoffset: -27;
  }
  100% {
    stroke-dasharray: 2 98;
    stroke-dashoffset: -100;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-snake-dash {
    stroke-dasharray: 29 71;
  }
}
`;

export function artwork({ spin, stroke }: Bindings<"spin" | "stroke">) {
  return (
    <svg
      className="ld2-snake-drawing"
      fill="none"
      role="presentation"
      viewBox="0 0 24 24"
    >
      <g {...spin()}>
        <circle
          className="ld2-snake-dash"
          cx="12"
          cy="12"
          pathLength={100}
          r={ARC.radius}
          stroke="currentColor"
          {...stroke}
          strokeWidth={ARC.stroke}
        />
      </g>
    </svg>
  );
}

export function Snake({ cap, easing, ...rest }: SnakeProps) {
  return (
    <SpinnerFrame css={css} name="snake" props={rest}>
      {artwork({
        spin: rotation("snake", easing),
        stroke: { strokeLinecap: linecap(cap) },
      })}
    </SpinnerFrame>
  );
}
