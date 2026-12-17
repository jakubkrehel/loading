import { SpinnerStyle, spinnerRoot } from "./frame";
import { animation } from "./motion";
import type { SpinnerProps } from "./types";

const css = `
.ld-compass-ticks {
  transform-origin: center;
  ${animation("compass", "ld-compass-turn", "ease-in-out")}
}

@keyframes ld-compass-turn {
  to {
    transform: rotate(90deg);
  }
}
`;

export function Compass(props: SpinnerProps) {
  return (
    <>
      <SpinnerStyle name="compass">{css}</SpinnerStyle>
      <svg
        {...spinnerRoot("compass", props)}
        fill="none"
        role="presentation"
        viewBox="0 0 16 16"
      >
        <g className="ld-compass-ticks" fill="currentColor">
          {[0, 90, 180, 270].map((angle) => (
            <rect
              height="4"
              key={angle}
              rx={2 / 3}
              transform={`rotate(${angle} 8 8)`}
              width={4 / 3}
              x={8 - 2 / 3}
            />
          ))}
        </g>
      </svg>
    </>
  );
}
