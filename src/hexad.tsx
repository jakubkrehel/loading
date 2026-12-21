import { renderSpinner, step } from "./frame";
import { animation, stagger } from "./motion";
import type { SpinnerProps } from "./types";

const DOTS = [0, 1, 2, 3, 4, 5];

const RADIUS = 9;

const MIDPOINT = RADIUS / 2;

const css = `
.ld2-hexad-dot {
  ${animation("hexad", "ld2-hexad-fold", "cubic-bezier(0.65, 0, 0.35, 1)")}
  animation-delay: ${stagger("hexad", 2)};
}

@keyframes ld2-hexad-fold {
  0%,
  8%,
  50%,
  100% {
    transform: translateY(0);
  }
  22%,
  36% {
    transform: translateY(${RADIUS - MIDPOINT}px);
  }
}
`;

export const drawing = {
  name: "hexad",
  css,
  artwork() {
    return (
      <svg
        className="ld2-hexad-drawing"
        fill="currentColor"
        role="presentation"
        viewBox="0 0 24 24"
      >
        {DOTS.map((dot) => (
          <g key={dot} transform={`rotate(${dot * 60} 12 12)`}>
            <circle
              className="ld2-hexad-dot"
              cx="12"
              cy={12 - RADIUS}
              r="2"
              style={step(dot % 2)}
            />
          </g>
        ))}
      </svg>
    );
  },
} as const;

export function Hexad(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
