import { fadeCss } from "./fade";
import { renderSpinner, step } from "./frame";
import { SIZE } from "./motion";
import type { SpinnerProps } from "./types";

const RING = [0, 1, 2, 7, null, 3, 6, 5, 4];

const PLACES = RING.filter((place) => place !== null).length;

const css = `
.ld2-swirl-drawing {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: calc(${SIZE} * 0.15625);
  box-sizing: border-box;
  padding: calc(${SIZE} * 0.0625);
}

.ld2-swirl-cell {
  background: currentColor;
  border-radius: calc(${SIZE} * 0.0625);
}
${fadeCss("swirl", "cell", PLACES, { dim: 0.2, rest: 0.6 })}
`;

export const drawing = {
  name: "swirl",
  css,
  artwork() {
    return (
      <span className="ld2-swirl-drawing">
        {RING.map((place, index) =>
          place === null ? (
            <span key={index} />
          ) : (
            <span className="ld2-swirl-cell" key={index} style={step(place)} />
          )
        )}
      </span>
    );
  },
} as const;

export function Swirl(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
