import { renderSpinner } from "./frame";
import { animation } from "./motion";
import type { SpinnerProps } from "./types";

const css = `
.ld2-pulse-ring {
  transform-origin: center;
  ${animation("pulse", "ld2-pulse-ripple", "ease-out")}
}

@keyframes ld2-pulse-ripple {
  from {
    opacity: 0.4;
    transform: scale(0.5);
  }
  to {
    opacity: 0;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-pulse-ring {
    opacity: 0.2;
  }
}
`;

export const drawing = {
  name: "pulse",
  css,
  artwork() {
    return (
      <svg
        className="ld2-pulse-drawing"
        fill="none"
        role="presentation"
        viewBox="0 0 16 16"
      >
        <circle
          className="ld2-pulse-ring"
          cx="8"
          cy="8"
          fill="currentColor"
          r="8"
        />
        <circle cx="8" cy="8" fill="currentColor" r="4" />
      </svg>
    );
  },
} as const;

export function Pulse(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
