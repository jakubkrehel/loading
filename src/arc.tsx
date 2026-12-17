import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss, spinClass } from "./easing";
import { SpinnerStyle, spinnerRoot } from "./frame";
import type { SpinnerProps } from "./types";

export interface ArcProps extends SpinnerProps, EasingProps, CapProps {}

const css = `
.ld-arc {
  display: inline-block;
}

.ld-arc-spin {
  display: block;
  width: 100%;
  height: 100%;
}

${rotationCss("arc")}
`;

export function Arc({ cap, easing, ...rest }: ArcProps) {
  return (
    <>
      <SpinnerStyle name="arc">{css}</SpinnerStyle>
      <span {...spinnerRoot("arc", rest)}>
        <svg
          className={spinClass("arc", easing)}
          fill="none"
          role="presentation"
          viewBox="0 0 24 24"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeDasharray="18 44.8"
            strokeLinecap={linecap(cap)}
            strokeWidth="2.5"
          />
        </svg>
      </span>
    </>
  );
}
