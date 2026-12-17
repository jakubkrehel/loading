import { SpinnerFrame } from "./frame";
import { animation } from "./motion";
import type { SpinnerProps } from "./types";

const css = `
.ld-pulse-ring {
  transform-origin: center;
  ${animation("pulse", "ld-pulse-ripple", "ease-out")}
}

@keyframes ld-pulse-ripple {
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
  .ld-pulse-ring {
    opacity: 0.2;
  }
}
`;

export function Pulse(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css} name="pulse" props={props}>
      <svg
        className="ld-pulse-drawing"
        fill="none"
        role="presentation"
        viewBox="0 0 16 16"
      >
        <circle
          className="ld-pulse-ring"
          cx="8"
          cy="8"
          fill="currentColor"
          r="8"
        />
        <circle cx="8" cy="8" fill="currentColor" r="4" />
      </svg>
    </SpinnerFrame>
  );
}
