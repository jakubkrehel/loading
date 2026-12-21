import { type Bindings, rotation } from "./bindings";
import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss } from "./easing";
import { SpinnerFrame } from "./frame";
import { LOOP_PATH } from "./geometry";
import type { SpinnerProps } from "./types";

export interface LoopProps extends SpinnerProps, EasingProps, CapProps {}

const LENGTH = 100;

const DASH = 30;

const css = `
${rotationCss(
  "loop",
  `to {
    stroke-dashoffset: ${-LENGTH};
  }`
)}
`;

export function artwork({ spin, stroke }: Bindings<"spin" | "stroke">) {
  return (
    <svg
      className="ld2-loop-drawing"
      fill="none"
      role="presentation"
      stroke="currentColor"
      strokeWidth="2.5"
      viewBox="0 0 24 24"
    >
      <path d={LOOP_PATH} opacity="0.2" />
      <path
        {...spin()}
        d={LOOP_PATH}
        pathLength={LENGTH}
        strokeDasharray={`${DASH} ${LENGTH - DASH}`}
        {...stroke}
      />
    </svg>
  );
}

export function Loop({ cap, easing, ...rest }: LoopProps) {
  return (
    <SpinnerFrame css={css} name="loop" props={rest}>
      {artwork({
        spin: rotation("loop", easing),
        stroke: { strokeLinecap: linecap(cap) },
      })}
    </SpinnerFrame>
  );
}
