import { SpinnerStyle, spinnerRoot, step } from "./frame";
import { animation, STEP_VAR } from "./motion";
import type { SpinnerProps } from "./types";

const BARS = [0, 1, 2];

const HOLE = 2;

const UNIT = 2.75;

const RISE = Math.sqrt(3) / 2;

const BAR: [number, number][] = [
  [-1, -2],
  [HOLE + 3, -2],
  [HOLE + 3, -1],
  [HOLE + 2, -1],
  [0, HOLE + 1],
  [0, HOLE],
  [HOLE + 1, -1],
  [-1, -1],
];

const OUTLINE = BAR.map(([along, up]) => {
  const x = (along + up / 2 - HOLE / 2) * UNIT;
  const y = (HOLE / 3 - up) * RISE * UNIT;
  return `${(12 + x).toFixed(3)} ${(13 + y).toFixed(3)}`;
}).join("L");

const css = `
.ld-tribar-turn {
  transform-origin: 12px 13px;
  ${animation("tribar", "ld-tribar-turn", "cubic-bezier(0.65, 0, 0.35, 1)")}
}

.ld-tribar-bar {
  opacity: calc(1 - var(${STEP_VAR}) * 0.35);
}

@keyframes ld-tribar-turn {
  0%,
  8% {
    transform: rotate(0);
  }
  30%,
  41.33% {
    transform: rotate(120deg);
  }
  63.33%,
  74.67% {
    transform: rotate(240deg);
  }
  96.67%,
  100% {
    transform: rotate(360deg);
  }
}
`;

export function Tribar(props: SpinnerProps) {
  return (
    <>
      <SpinnerStyle name="tribar">{css}</SpinnerStyle>
      <svg
        {...spinnerRoot("tribar", props)}
        fill="currentColor"
        role="presentation"
        viewBox="0 0 24 24"
      >
        <g className="ld-tribar-turn">
          {BARS.map((bar) => (
            <g key={bar} transform={`rotate(${bar * -120} 12 13)`}>
              <path
                className="ld-tribar-bar"
                d={`M${OUTLINE}z`}
                style={step(bar)}
              />
            </g>
          ))}
        </g>
      </svg>
    </>
  );
}
