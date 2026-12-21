import { renderSpinner, step } from "./frame";
import { animation, STEP_VAR, stagger } from "./motion";
import type { SpinnerProps } from "./types";

const DOTS = [0, 1];

const css = `
.ld2-eclipse-drawing {
  position: relative;
}

.ld2-eclipse-dot {
  position: absolute;
  top: 30%;
  left: 30%;
  width: 40%;
  height: 40%;
  background: currentColor;
  border-radius: 50%;
  ${animation("eclipse", ["ld2-eclipse-slide", "ld2-eclipse-depth"], "ease-in-out")}
  animation-delay: ${stagger("eclipse", DOTS.length)};
}

@keyframes ld2-eclipse-slide {
  0%,
  100% {
    translate: 75% 0;
  }
  50% {
    translate: -75% 0;
  }
}

@keyframes ld2-eclipse-depth {
  0%,
  50%,
  100% {
    opacity: 0.75;
    scale: 1;
  }
  25% {
    opacity: 1;
    scale: 1.3;
  }
  75% {
    opacity: 0.5;
    scale: 0.7;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-eclipse-dot {
    translate: calc(var(${STEP_VAR}) * 150% - 75%) 0;
  }
}
`;

export const drawing = {
  name: "eclipse",
  css,
  artwork() {
    return (
      <span className="ld2-eclipse-drawing">
        {DOTS.map((index) => (
          <span className="ld2-eclipse-dot" key={index} style={step(index)} />
        ))}
      </span>
    );
  },
} as const;

export function Eclipse(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
