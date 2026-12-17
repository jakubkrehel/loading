import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss, spinClass } from "./easing";
import { SpinnerFrame } from "./frame";
import { ARC } from "./geometry";
import type { SpinnerProps } from "./types";

export interface RingProps extends SpinnerProps, EasingProps, CapProps {}

const css = `
${rotationCss("ring")}
`;

export function Ring({ cap, easing, ...rest }: RingProps) {
  return (
    <SpinnerFrame css={css} name="ring" props={rest}>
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
          className={spinClass("ring", easing)}
          cx="12"
          cy="12"
          r={ARC.radius}
          stroke="currentColor"
          strokeDasharray="16 46.8"
          strokeLinecap={linecap(cap)}
          strokeWidth={ARC.stroke}
        />
      </svg>
    </SpinnerFrame>
  );
}
