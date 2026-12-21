import { type Bindings, rotation } from "./bindings";
import { type CapProps, linecap } from "./cap";
import { type EasingProps, rotationCss } from "./easing";
import { SpinnerFrame } from "./frame";
import { ARC } from "./geometry";
import type { SpinnerProps } from "./types";

export interface ArcProps extends SpinnerProps, EasingProps, CapProps {}

const css = `
.ld2-arc-spin {
  display: block;
  width: 100%;
  height: 100%;
}

${rotationCss("arc")}
`;

export function artwork({ spin, stroke }: Bindings<"spin" | "stroke">) {
  return (
    <span className="ld2-arc-drawing">
      <svg {...spin()} fill="none" role="presentation" viewBox="0 0 24 24">
        <circle
          cx="12"
          cy="12"
          r={ARC.radius}
          stroke="currentColor"
          strokeDasharray="18 44.8"
          {...stroke}
          strokeWidth={ARC.stroke}
        />
      </svg>
    </span>
  );
}

export function Arc({ cap, easing, ...rest }: ArcProps) {
  return (
    <SpinnerFrame css={css} name="arc" props={rest}>
      {artwork({
        spin: rotation("arc", easing),
        stroke: { strokeLinecap: linecap(cap) },
      })}
    </SpinnerFrame>
  );
}
