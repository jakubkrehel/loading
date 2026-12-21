import { renderSpinner } from "./frame";
import { SQUARE } from "./geometry";
import { animation, SIZE } from "./motion";
import type { SpinnerProps } from "./types";

const css = `
.ld2-flip-drawing {
  perspective: calc(${SIZE} * 3);
}

.ld2-flip-face {
  display: block;
  width: ${SQUARE.side}%;
  height: ${SQUARE.side}%;
  margin: ${(100 - SQUARE.side) / 2}%;
  background: currentColor;
  border-radius: calc(${SIZE} * ${SQUARE.flipRadius});
  ${animation("flip", "ld2-flip-turn", "ease-in-out")}
}

@keyframes ld2-flip-turn {
  0% {
    transform: rotateX(0) rotateY(0);
  }
  50% {
    transform: rotateX(-180deg) rotateY(0);
  }
  100% {
    transform: rotateX(-180deg) rotateY(-180deg);
  }
}
`;

export const drawing = {
  name: "flip",
  css,
  artwork() {
    return (
      <span className="ld2-flip-drawing">
        <span className="ld2-flip-face" />
      </span>
    );
  },
} as const;

export function Flip(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
