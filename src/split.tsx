import { renderSpinner, step } from "./frame";
import { SPLIT } from "./geometry";
import { animation, STEP_VAR } from "./motion";
import type { SpinnerProps } from "./types";

const DOTS = [0, 1];

const APART = `calc((var(${STEP_VAR}) * 2 - 1) * ${SPLIT.offset}px) 0`;

const css = `
.ld2-split-dot {
  transform-box: fill-box;
  transform-origin: center;
  ${animation("split", "ld2-split-part", "cubic-bezier(0.65, 0, 0.35, 1)")}
}

@keyframes ld2-split-part {
  0%,
  100% {
    translate: 0 0;
    scale: 1;
  }
  40%,
  60% {
    translate: ${APART};
    scale: ${SPLIT.scale};
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-split-dot {
    translate: ${APART};
    scale: ${SPLIT.scale};
  }
}
`;

export const drawing = {
  name: "split",
  css,
  artwork() {
    return (
      <svg
        className="ld2-split-drawing"
        fill="currentColor"
        role="presentation"
        viewBox="0 0 24 24"
      >
        {DOTS.map((dot) => (
          <circle
            className="ld2-split-dot"
            cx="12"
            cy="12"
            key={dot}
            r={SPLIT.radius}
            style={step(dot)}
          />
        ))}
      </svg>
    );
  },
} as const;

export function Split(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
