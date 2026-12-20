import { SpinnerFrame, step } from "./frame";
import { squareCss, squareGridCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [5, 0, 3, 4],
  [4, 3, 0, 5],
  [3, 2, 1, 0],
];

const endpoints = squareCss(
  "pivot",
  6,
  `
  0%, 2%, 98%, 100% { opacity: 1; }
  16%, 84% { opacity: 0.16; }
`
);

const css = `
${squareGridCss("pivot", ROWS.length)}
${endpoints}
.ld2-pivot-center {
  animation-name: ld2-pivot-center;
}

@keyframes ld2-pivot-center {
  0%, 19%, 81%, 100% { opacity: 1; }
  33%, 67% { opacity: 0.16; }
}
`;

export function Pivot(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css} name="pivot" props={props}>
      <span className="ld2-pivot-drawing">
        {ROWS.map((row, y) =>
          row.map((beat, x) => (
            <span
              className={
                x > 0 && x < 3 && y > 0 && y < 3
                  ? "ld2-pivot-cell ld2-pivot-center"
                  : "ld2-pivot-cell"
              }
              key={`${x}-${y}`}
              style={step(beat)}
            />
          ))
        )}
      </span>
    </SpinnerFrame>
  );
}
