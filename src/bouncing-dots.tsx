import { renderSpinner, step } from "./frame";
import { DOT } from "./geometry";
import { animation, SIZE, stagger } from "./motion";
import type { SpinnerProps } from "./types";

const DOTS = Array.from({ length: 3 }, (_, index) => index);

const css = `
.ld2-bouncing-dots-drawing {
  display: flex;
  align-items: center;
  gap: calc(${SIZE} * ${DOT.gap});
  width: auto;
}

.ld2-bouncing-dots-dot {
  width: calc(${SIZE} * ${DOT.diameter});
  height: calc(${SIZE} * ${DOT.diameter});
  background: currentColor;
  border-radius: 9999px;
  ${animation("bouncing-dots", "ld2-bouncing-dots-bounce", "ease-in-out alternate")}
  animation-delay: calc(2 * ${stagger("bouncing-dots", DOTS.length)});
}

@keyframes ld2-bouncing-dots-bounce {
  from {
    transform: translateY(${DOT.from * 100}%);
  }
  to {
    transform: translateY(${DOT.to * 100}%);
  }
}
`;

export const drawing = {
  name: "bouncing-dots",
  css,
  artwork() {
    return (
      <span className="ld2-bouncing-dots-drawing">
        {DOTS.map((dot) => (
          <span className="ld2-bouncing-dots-dot" key={dot} style={step(dot)} />
        ))}
      </span>
    );
  },
} as const;

export function BouncingDots(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
