import { cssVars, SpinnerStyle, spinnerRoot } from "./frame";
import { animation } from "./motion";
import type { SpinnerProps } from "./types";

const RADIUS = 7;

const SLIDE = RADIUS / 2;

const OVERLAP = 0.4;

const HALVES = [
  { side: -1, sweep: 1 },
  { side: 1, sweep: 0 },
];

function apart(reach: number): string {
  return `transform: translateX(calc(var(--ld-halves-side) * ${reach}px));`;
}

const css = `
.ld-halves-disc {
  transform-origin: center;
  ${animation("halves", "ld-halves-turn", "cubic-bezier(0.65, 0, 0.35, 1)")}
}

.ld-halves-half {
  ${animation("halves", "ld-halves-part", "cubic-bezier(0.65, 0, 0.35, 1)")}
}

@keyframes ld-halves-turn {
  0%,
  22% {
    transform: rotate(0);
  }
  42%,
  72% {
    transform: rotate(90deg);
  }
  92%,
  100% {
    transform: rotate(180deg);
  }
}

@keyframes ld-halves-part {
  0%,
  4%,
  42%,
  54%,
  92%,
  100% {
    ${apart(0)}
  }
  18%,
  24%,
  68%,
  74% {
    ${apart(SLIDE)}
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld-halves-half {
    ${apart(SLIDE)}
  }
}
`;

export function Halves(props: SpinnerProps) {
  return (
    <>
      <SpinnerStyle name="halves">{css}</SpinnerStyle>
      <svg
        {...spinnerRoot("halves", props)}
        fill="currentColor"
        role="presentation"
        viewBox="0 0 24 24"
      >
        <g className="ld-halves-disc">
          {HALVES.map(({ side, sweep }) => (
            <path
              className="ld-halves-half"
              d={`M${12 - RADIUS} ${12 - side * OVERLAP}v${side * OVERLAP}a${RADIUS} ${RADIUS} 0 0 ${sweep} ${2 * RADIUS} 0v${-side * OVERLAP}z`}
              key={side}
              style={cssVars({ "--ld-halves-side": side })}
            />
          ))}
        </g>
      </svg>
    </>
  );
}
