import { SpinnerStyle, spinnerRoot, step } from "./frame";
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
.ld-jam-road,
.ld-jam-car {
  transform-origin: center;
}

.ld-jam-road {
  ${animation("jam", "ld-jam-drift", "linear")}
}

.ld-jam-car {
  ${animation("jam", "ld-jam-lap", "linear")}
  animation-duration: ${LAP};
  animation-delay: calc(${LAP} * var(${STEP_VAR}) / -${CARS.length});
}

@keyframes ld-jam-drift {
  to {
    transform: rotate(-360deg);
  }
}

@keyframes ld-jam-lap {
  ${FRAMES}
}
`;

export function Jam(props: SpinnerProps) {
  return (
    <>
      <SpinnerStyle name="jam">{css}</SpinnerStyle>
      <svg
        {...spinnerRoot("jam", props)}
        fill="currentColor"
        role="presentation"
        viewBox="0 0 24 24"
      >
        <g className="ld-jam-road">
          {CARS.map((car) => (
            <circle
              className="ld-jam-car"
              cx="12"
              cy="3.5"
              key={car}
              r="1.85"
              style={{ ...step(car), transform: lap(car / CARS.length) }}
            />
          ))}
        </g>
      </svg>
    </>
  );
}
