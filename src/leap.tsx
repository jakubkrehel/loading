import { renderSpinner, step } from "./frame";
import { DOT } from "./geometry";
import { animation, SIZE, STEP_VAR, stagger } from "./motion";
import type { SpinnerProps } from "./types";

const DOTS = Array.from({ length: 3 }, (_, index) => index);

const css = `
.ld2-leap-drawing {
  --ld-leap-dot: round(calc(${SIZE} * ${DOT.diameter}), 1px);
  --ld-leap-gap: calc((${SIZE} - var(--ld-leap-dot)) / 2);
  position: relative;
}

.ld2-leap-wrapper {
  position: absolute;
  top: var(--ld-leap-gap);
  left: 0;
  width: 100%;
  height: var(--ld-leap-dot);
  ${animation("leap", "ld2-leap-hop", "ease-in-out")}
  animation-delay: ${stagger("leap", DOTS.length)};
}

.ld2-leap-dot {
  position: absolute;
  inset: 0 auto 0 0;
  width: var(--ld-leap-dot);
  background: currentColor;
  border-radius: 50%;
}

@keyframes ld2-leap-hop {
  0% {
    transform: translateX(0) rotate(0);
  }
  33.33% {
    transform: translateX(0) rotate(180deg);
  }
  66.66% {
    transform: translateX(calc(var(--ld-leap-gap) * -1)) rotate(180deg);
  }
  100% {
    transform: translateX(calc(var(--ld-leap-gap) * -2)) rotate(180deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-leap-wrapper {
    transform: translateX(calc(var(${STEP_VAR}) * var(--ld-leap-gap)));
  }
}
`;

export const drawing = {
  name: "leap",
  css,
  layout: { key: "size" },
  artwork({ size }: SpinnerProps) {
    return (
      <span className="ld2-leap-drawing" key={size}>
        {DOTS.map((index) => (
          <span className="ld2-leap-wrapper" key={index} style={step(index)}>
            <span className="ld2-leap-dot" />
          </span>
        ))}
      </span>
    );
  },
} as const;

export function Leap(props: SpinnerProps) {
  return renderSpinner(drawing, props, { size: props.size });
}
