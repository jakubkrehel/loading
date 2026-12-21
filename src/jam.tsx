import { renderSpinner, step } from "./frame";
import { animation, duration, STEP_VAR } from "./motion";
import type { SpinnerProps } from "./types";

const CARS = [0, 1, 2, 3, 4, 5];

const SLOWDOWN = 0.5;

const STEPS = 20;

const LAP = `calc(${duration("jam")} / 2)`;

function lap(along: number): string {
  const angle =
    360 * (along + (SLOWDOWN * Math.sin(2 * Math.PI * along)) / (2 * Math.PI));
  return `rotate(${angle.toFixed(2)}deg)`;
}

const FRAMES = Array.from(
  { length: STEPS + 1 },
  (_, index) => `${((index * 100) / STEPS).toFixed(0)}% {
    transform: ${lap(index / STEPS)};
  }`
).join("\n  ");

const css = `
.ld2-jam-road,
.ld2-jam-car {
  transform-origin: center;
}

.ld2-jam-road {
  ${animation("jam", "ld2-jam-drift", "linear")}
}

.ld2-jam-car {
  ${animation("jam", "ld2-jam-lap", "linear")}
  animation-duration: ${LAP};
  animation-delay: calc(${LAP} * var(${STEP_VAR}) / -${CARS.length});
}

@keyframes ld2-jam-drift {
  to {
    transform: rotate(-360deg);
  }
}

@keyframes ld2-jam-lap {
  ${FRAMES}
}
`;

export const drawing = {
  name: "jam",
  css,
  artwork() {
    return (
      <svg
        className="ld2-jam-drawing"
        fill="currentColor"
        role="presentation"
        viewBox="0 0 24 24"
      >
        <g className="ld2-jam-road">
          {CARS.map((car) => (
            <circle
              className="ld2-jam-car"
              cx="12"
              cy="3.5"
              key={car}
              r="1.85"
              style={{ ...step(car), transform: lap(car / CARS.length) }}
            />
          ))}
        </g>
      </svg>
    );
  },
} as const;

export function Jam(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
