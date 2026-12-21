import { renderSpinner } from "./frame";
import { animation } from "./motion";
import type { SpinnerProps } from "./types";

const css = `
.ld2-compass-ticks {
  transform-origin: center;
  ${animation("compass", "ld2-compass-turn", "ease-in-out")}
}

@keyframes ld2-compass-turn {
  to {
    transform: rotate(90deg);
  }
}
`;

export const drawing = {
  name: "compass",
  css,
  artwork() {
    return (
      <svg
        className="ld2-compass-drawing"
        fill="none"
        role="presentation"
        viewBox="0 0 16 16"
      >
        <g className="ld2-compass-ticks" fill="currentColor">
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
    );
  },
} as const;

export function Compass(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
