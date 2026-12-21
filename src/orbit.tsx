import { type Bindings, rotation } from "./bindings";
import { type EasingProps, rotationCss } from "./easing";
import { SpinnerFrame } from "./frame";
import { ORBIT } from "./geometry";
import { SIZE } from "./motion";
import type { SpinnerProps } from "./types";

export interface OrbitProps extends SpinnerProps, EasingProps {}

const css = `
.ld2-orbit-drawing {
  --ld-orbit-stroke: calc(${SIZE} * ${ORBIT.stroke});
  position: relative;
}

.ld2-orbit-track {
  position: absolute;
  inset: ${ORBIT.inset}%;
  border-radius: 9999px;
  background: conic-gradient(from 180deg, transparent 0deg, currentColor 180deg, transparent 180deg);
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - var(--ld-orbit-stroke)), #000 0);
  mask: radial-gradient(farthest-side, transparent calc(100% - var(--ld-orbit-stroke)), #000 0);
}

.ld2-orbit-dot {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 25%;
  height: 25%;
  background: currentColor;
  border-radius: 9999px;
  transform: translate(-50%, -50%);
}

${rotationCss("orbit")}
`;

export function artwork({ spin }: Bindings<"spin">) {
  return (
    <span className="ld2-orbit-drawing">
      <span className="ld2-orbit-dot" />
      <span {...spin("ld2-orbit-track")} />
    </span>
  );
}

export function Orbit({ easing, ...rest }: OrbitProps) {
  return (
    <SpinnerFrame css={css} name="orbit" props={rest}>
      {artwork({ spin: rotation("orbit", easing) })}
    </SpinnerFrame>
  );
}
