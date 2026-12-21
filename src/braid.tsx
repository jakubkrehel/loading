import { renderSpinner, step } from "./frame";
import { animation, duration, STEP_VAR } from "./motion";
import type { SpinnerProps } from "./types";

const STRANDS = [0, 1, 2];

const WIDTH = 8.5;

const HEIGHT = 4.75;

const LAG = `var(${STEP_VAR}) / -${STRANDS.length}`;

function sway(name: string, axis: string, reach: number): string {
  return `
@keyframes ${name} {
  0%,
  100% {
    transform: translate${axis}(${reach}px);
    animation-timing-function: cubic-bezier(0.47, 0, 0.745, 0.715);
  }
  25%,
  75% {
    transform: translate${axis}(0);
    animation-timing-function: cubic-bezier(0.39, 0.575, 0.565, 1);
  }
  50% {
    transform: translate${axis}(${-reach}px);
    animation-timing-function: cubic-bezier(0.47, 0, 0.745, 0.715);
  }
}
`;
}

function rest(axis: string, reach: number, turns: number): string {
  const along = Math.cos((turns * 2 * Math.PI) / STRANDS.length);
  return `translate${axis}(${(reach * along).toFixed(2)}px)`;
}

const css = `
.ld2-braid-across {
  ${animation("braid", "ld2-braid-across", "linear")}
  animation-delay: calc(${duration("braid")} * ${LAG});
}

.ld2-braid-strand {
  ${animation("braid", "ld2-braid-over", "linear")}
  animation-duration: calc(${duration("braid")} / 2);
  animation-delay: calc(${duration("braid")} * (${LAG} - 0.375));
}
${sway("ld2-braid-across", "X", WIDTH)}
${sway("ld2-braid-over", "Y", HEIGHT)}
`;

export const drawing = {
  name: "braid",
  css,
  artwork() {
    return (
      <svg
        className="ld2-braid-drawing"
        fill="currentColor"
        role="presentation"
        viewBox="0 0 24 24"
      >
        {STRANDS.map((strand) => (
          <g
            className="ld2-braid-across"
            key={strand}
            style={{ ...step(strand), transform: rest("X", WIDTH, strand) }}
          >
            <circle
              className="ld2-braid-strand"
              cx="12"
              cy="12"
              r="2.75"
              style={{ transform: rest("Y", HEIGHT, strand * 2 + 0.75) }}
            />
          </g>
        ))}
      </svg>
    );
  },
} as const;

export function Braid(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
