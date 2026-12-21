import { renderSpinner } from "./frame";
import { SQUARE } from "./geometry";
import { animation, SIZE } from "./motion";
import type { SpinnerProps } from "./types";

const css = `
.ld2-morph-shape {
  display: block;
  width: ${SQUARE.side}%;
  height: ${SQUARE.side}%;
  margin: ${(100 - SQUARE.side) / 2}%;
  background: currentColor;
  border-radius: calc(${SIZE} * ${SQUARE.morphRadius});
  ${animation("morph", "ld2-morph-round", "ease-in-out")}
}

@keyframes ld2-morph-round {
  0% {
    border-radius: calc(${SIZE} * ${SQUARE.morphRadius});
    transform: rotate(0);
  }
  50% {
    border-radius: 50%;
    transform: rotate(45deg);
  }
  100% {
    border-radius: calc(${SIZE} * ${SQUARE.morphRadius});
    transform: rotate(90deg);
  }
}
`;

export const drawing = {
  name: "morph",
  css,
  artwork() {
    return (
      <span className="ld2-morph-drawing">
        <span className="ld2-morph-shape" />
      </span>
    );
  },
} as const;

export function Morph(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
