import { type Bindings, rotation } from "./bindings";
import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss } from "./easing";
import { SpinnerFrame } from "./frame";
import type { SpinnerProps } from "./types";

export interface TraceProps extends SpinnerProps, EasingProps, CapProps {}

const VIEW = 20;

const SIDE = 17.5;

const RADIUS = 4;

const LENGTH = 100;

const DASH = 25.34;

const RECT = {
  height: SIDE,
  rx: RADIUS,
  width: SIDE,
  x: (VIEW - SIDE) / 2,
  y: (VIEW - SIDE) / 2,
};

const css = `
${rotationCss(
  "trace",
  `to {
    stroke-dashoffset: ${-LENGTH};
  }`
)}
`;

export function artwork({ spin, stroke }: Bindings<"spin" | "stroke">) {
  return (
    <svg
      className="ld2-trace-drawing"
      fill="none"
      role="presentation"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox={`0 0 ${VIEW} ${VIEW}`}
    >
      <rect {...RECT} opacity="0.2" />
      <rect
        {...RECT}
        {...spin()}
        pathLength={LENGTH}
        strokeDasharray={`${DASH} ${LENGTH - DASH}`}
        {...stroke}
      />
    </svg>
  );
}

export function Trace({ cap, easing, ...rest }: TraceProps) {
  return (
    <SpinnerFrame css={css} name="trace" props={rest}>
      {artwork({
        spin: rotation("trace", easing),
        stroke: { strokeLinecap: linecap(cap) },
      })}
    </SpinnerFrame>
  );
}
