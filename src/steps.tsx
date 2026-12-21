import { renderSpinner, step } from "./frame";
import { animation, beatDelay, STEP_VAR, stagger } from "./motion";
import { DEFAULT_STEPS_ROWS, type StepsRows } from "./options";
import type { SpinnerProps } from "./types";

export interface StepsProps extends SpinnerProps {
  rows?: StepsRows;
}

const SEGMENTS = [1, 7, 13, 19];

const ROWS: Record<StepsRows, number[]> = {
  double: [5, 13],
  single: [9],
};

const SLOTS = SEGMENTS.length * 2;

const css = `
.ld2-steps-segment {
  ${animation("steps", "ld2-steps-light", "step-end")}
  animation-delay: ${beatDelay(stagger("steps", SLOTS))};
}

@keyframes ld2-steps-light {
  0% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0.15;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-steps-segment {
    opacity: calc(1 - var(${STEP_VAR}) * 0.25);
  }
}
`;

export const drawing = {
  name: "steps",
  css,
  layout: { switchOn: "rows" },
  artwork({ rows = DEFAULT_STEPS_ROWS }: StepsProps) {
    return (
      <svg
        className="ld2-steps-drawing"
        fill="currentColor"
        role="presentation"
        viewBox="0 0 24 24"
      >
        {ROWS[rows].map((y) =>
          SEGMENTS.map((x, index) => (
            <rect
              className="ld2-steps-segment"
              height="6"
              key={`${x}-${y}`}
              rx="1.25"
              style={step(index)}
              width="4"
              x={x}
              y={y}
            />
          ))
        )}
      </svg>
    );
  },
} as const;

export function Steps({ rows, ...props }: StepsProps) {
  return renderSpinner(drawing, props, { rows });
}
