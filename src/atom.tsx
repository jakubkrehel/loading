import { type Bindings, rotation } from "./bindings";
import { type EasingProps, rotationCss } from "./easing";
import { cssVars, SpinnerFrame, step } from "./frame";
import { ATOM_ORBITS } from "./geometry";
import { SIZE, stagger } from "./motion";
import type { SpinnerProps } from "./types";

export interface AtomProps extends SpinnerProps, EasingProps {}

const ORBITS = Array.from({ length: ATOM_ORBITS }, (_, index) => index);

const TILT = 180 / ORBITS.length;

const STROKE = `calc(${SIZE} * 0.055)`;

const INNER_STROKE = `calc(${SIZE} * 0.045)`;

const css = `
.ld2-atom-drawing {
  position: relative;
}

.ld2-atom-shell {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  border: ${STROKE} solid currentColor;
  border-radius: 9999px;
}

.ld2-atom-orbit {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform: rotate(var(--ld-atom-tilt)) rotateX(90deg);
}

.ld2-atom-ring {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  border: ${INNER_STROKE} solid currentColor;
  border-radius: 9999px;
  transform: rotateX(90deg);
}

${rotationCss("atom")}

.ld2-atom-spin {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  animation-delay: ${stagger("atom", ORBITS.length)};
}

@media (prefers-reduced-motion: reduce) {
  .ld2-atom-spin {
    transform: rotate(${TILT}deg);
  }
}
`;

export function artwork({ spin }: Bindings<"spin">) {
  return (
    <span className="ld2-atom-drawing">
      <span className="ld2-atom-shell" />
      {ORBITS.map((index) => (
        <span
          className="ld2-atom-orbit"
          key={index}
          style={cssVars({ "--ld-atom-tilt": `${index * TILT}deg` })}
        >
          <span {...spin()} style={step(index)}>
            <span className="ld2-atom-ring" />
          </span>
        </span>
      ))}
    </span>
  );
}

export function Atom({ easing, ...rest }: AtomProps) {
  return (
    <SpinnerFrame css={css} name="atom" props={rest}>
      {artwork({ spin: rotation("atom", easing) })}
    </SpinnerFrame>
  );
}
