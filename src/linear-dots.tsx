import { renderSpinner, step } from "./frame";
import { DOT } from "./geometry";
import { animation, SIZE, stagger } from "./motion";
import type { SpinnerProps } from "./types";

const DOTS = Array.from({ length: 3 }, (_, index) => index);

const css = `
.ld2-linear-dots-drawing {
  display: flex;
  align-items: center;
  gap: calc(${SIZE} * ${DOT.gap});
  width: auto;
}

.ld2-linear-dots-dot {
  width: calc(${SIZE} * ${DOT.diameter});
  height: calc(${SIZE} * ${DOT.diameter});
  background: currentColor;
  border-radius: 9999px;
  ${animation("linear-dots", "ld2-linear-dots-fade", "linear")}
  animation-delay: ${stagger("linear-dots", DOTS.length)};
}

@keyframes ld2-linear-dots-fade {
  0% {
    opacity: 1;
  }
  66.67% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-linear-dots-dot {
    opacity: 0.75;
  }
}
`;

export const drawing = {
  name: "linear-dots",
  css,
  artwork() {
    return (
      <span className="ld2-linear-dots-drawing">
        {DOTS.map((dot) => (
          <span className="ld2-linear-dots-dot" key={dot} style={step(dot)} />
        ))}
      </span>
    );
  },
} as const;

export function LinearDots(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
