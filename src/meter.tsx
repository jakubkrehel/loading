import { renderSpinner, step } from "./frame";
import { animation, beatDelay, stagger } from "./motion";
import { squareGridCss } from "./squares";
import type { SpinnerProps } from "./types";

const COLUMN_BEATS = [0, 3, 1, 4, 2];
const LEVEL_STARTS = [40, 30, 20, 10];
function levelClass(start: number) {
  return `ld2-meter-level-${start}`;
}

const css =
  squareGridCss("meter", COLUMN_BEATS.length) +
  LEVEL_STARTS.map(
    (start) => `
.${levelClass(start)} {
  opacity: ${(50 - start) / 50};
  ${animation("meter", `ld2-meter-rise-${start}`, "step-end")}
  animation-delay: ${beatDelay(stagger("meter", COLUMN_BEATS.length))};
}

@keyframes ld2-meter-rise-${start} {
  0%, ${100 - start}%, 100% { opacity: 0.12; }
  ${start}% { opacity: 1; }
}
`
  ).join("");

export const drawing = {
  name: "meter",
  css,
  artwork() {
    return (
      <span className="ld2-meter-drawing">
        {LEVEL_STARTS.map((start) =>
          COLUMN_BEATS.map((beat) => (
            <span
              className={levelClass(start)}
              key={`${start}-${beat}`}
              style={step(beat)}
            />
          ))
        )}
        {COLUMN_BEATS.map((beat) => (
          <span key={beat} />
        ))}
      </span>
    );
  },
} as const;

export function Meter(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
