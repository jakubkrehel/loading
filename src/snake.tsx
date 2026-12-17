import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss, spinClass } from "./easing";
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
    stroke-dasharray: 1 100;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 45 100;
    stroke-dashoffset: -17;
  }
  100% {
    stroke-dasharray: 45 100;
    stroke-dashoffset: -62;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-snake-dash {
    stroke-dasharray: 18 100;
  }
}
`;

export function Snake({ cap, easing, ...rest }: SnakeProps) {
  return (
    <SpinnerFrame css={css} name="snake" props={rest}>
      <svg
        className="ld2-snake-drawing"
        fill="none"
        role="presentation"
        viewBox="0 0 24 24"
      >
        <g className={spinClass("snake", easing)}>
          <circle
            className="ld2-snake-dash"
            cx="12"
            cy="12"
            r={ARC.radius}
            stroke="currentColor"
            strokeLinecap={linecap(cap)}
            strokeWidth={ARC.stroke}
          />
        </g>
      </svg>
    </SpinnerFrame>
  );
}
