import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss, spinClass } from "./easing";
import { SpinnerFrame } from "./frame";
import { ARC } from "./geometry";
import type { SpinnerProps } from "./types";

export interface ArcProps extends SpinnerProps, EasingProps, CapProps {}

const css = `
${rotationCss("arc")}
`;

export function Arc({ cap, easing, ...rest }: ArcProps) {
  return (
    <SpinnerFrame css={css} name="arc" props={rest}>
      <svg
        className="ld2-arc-drawing"
        fill="none"
        role="presentation"
        viewBox="0 0 24 24"
      >
        <circle
          className={spinClass("arc", easing)}
          cx="12"
          cy="12"
          r={ARC.radius}
          stroke="currentColor"
          strokeDasharray="18 44.8"
          strokeLinecap={linecap(cap)}
          strokeWidth={ARC.stroke}
        />
      </svg>
    </SpinnerFrame>
  );
}
