import { type Bindings, variantClass } from "./bindings";
import { SpinnerFrame, step } from "./frame";
import { animation, SIZE, STEP_VAR, stagger } from "./motion";
import { DEFAULT_RIPPLE_DIRECTION, type RippleDirection } from "./options";
import type { SpinnerProps } from "./types";

export interface RippleProps extends SpinnerProps {
  direction?: RippleDirection;
}

const RINGS = Array.from({ length: 3 }, (_, index) => index);

const css = `
.ld2-ripple-drawing {
  position: relative;
}

.ld2-ripple-ring {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  border: calc(${SIZE} / 11) solid currentColor;
  border-radius: 9999px;
  ${animation("ripple", "ld2-ripple-spread", "ease-out")}
  animation-delay: ${stagger("ripple", RINGS.length)};
}

.ld2-ripple-ring-in {
  animation-direction: reverse;
}

@keyframes ld2-ripple-spread {
  from {
    opacity: 1;
    transform: scale(0);
  }
  to {
    opacity: 0;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-ripple-ring {
    opacity: 0.4;
    transform: scale(calc((var(${STEP_VAR}) + 1) / ${RINGS.length}));
  }
}
`;

export function artwork({ variant }: Bindings<"variant">) {
  return (
    <span className="ld2-ripple-drawing">
      {RINGS.map((index) => (
        <span
          {...variant("ld2-ripple-ring", "direction")}
          key={index}
          style={step(index)}
        />
      ))}
    </span>
  );
}

export function Ripple({
  direction = DEFAULT_RIPPLE_DIRECTION,
  ...rest
}: RippleProps) {
  return (
    <SpinnerFrame css={css} name="ripple" props={rest}>
      {artwork({
        variant: (base) => ({ className: variantClass(base, direction) }),
      })}
    </SpinnerFrame>
  );
}
