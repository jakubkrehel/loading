import { type Bindings, rotation } from "./bindings";
import { type EasingProps, rotationCss } from "./easing";
import { SpinnerFrame } from "./frame";
import { SIZE } from "./motion";
import type { SpinnerProps } from "./types";

export interface CometProps extends SpinnerProps, EasingProps {}

const css = `
.ld2-comet-drawing {
  --ld-comet-stroke: calc(${SIZE} * 0.12);
  position: relative;
}

.ld2-comet-spin {
  position: absolute;
  inset: 0;
}

.ld2-comet-tail {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  background: conic-gradient(from 0deg, transparent, currentColor);
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - var(--ld-comet-stroke)), #000 0);
  mask: radial-gradient(farthest-side, transparent calc(100% - var(--ld-comet-stroke)), #000 0);
}

.ld2-comet-head {
  position: absolute;
  top: 0;
  left: 50%;
  width: var(--ld-comet-stroke);
  height: var(--ld-comet-stroke);
  background: currentColor;
  border-radius: 9999px;
  transform: translateX(-50%);
}

${rotationCss("comet")}
`;

export function artwork({ spin }: Bindings<"spin">) {
  return (
    <span className="ld2-comet-drawing">
      <span {...spin()}>
        <span className="ld2-comet-tail" />
        <span className="ld2-comet-head" />
      </span>
    </span>
  );
}

export function Comet({ easing, ...rest }: CometProps) {
  return (
    <SpinnerFrame css={css} name="comet" props={rest}>
      {artwork({ spin: rotation("comet", easing) })}
    </SpinnerFrame>
  );
}
