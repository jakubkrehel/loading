import { SpinnerFrame, step } from "./frame";
import { animation, stagger } from "./motion";
import { squareGridCss } from "./squares";
import type { SpinnerProps } from "./types";

const COLUMN_BEATS = [0, 3, 1, 4, 2];
const LEVEL_STARTS = [40, 30, 20, 10];
const css =
  squareGridCss("meter", COLUMN_BEATS.length) +
  LEVEL_STARTS.map(
    (start) => `
.ld2-meter-level-${start} {
  opacity: ${(50 - start) / 50};
  ${animation("meter", `ld2-meter-rise-${start}`, "ease-in-out")}
  animation-delay: ${stagger("meter", COLUMN_BEATS.length)};
}

@keyframes ld2-meter-rise-${start} {
  0%, ${start}%, ${100 - start}%, 100% { opacity: 0.12; }
  ${start + 8}%, ${92 - start}% { opacity: 1; }
}
`
  ).join("");

export function Meter(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css} name="meter" props={props}>
      <span className="ld2-meter-drawing">
        {LEVEL_STARTS.map((start) =>
          COLUMN_BEATS.map((beat) => (
            <span
              className={`ld2-meter-level-${start}`}
              key={`${start}-${beat}`}
              style={step(beat)}
            />
          ))
        )}
        {COLUMN_BEATS.map((beat) => (
          <span key={beat} />
        ))}
      </span>
    </SpinnerFrame>
  );
}
