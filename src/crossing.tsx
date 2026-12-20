import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [null, null, null, null, null],
  [1, 2, null, 2, 1],
  [0, null, 3, null, 0],
  [5, 4, null, 4, 5],
  [null, null, null, null, null],
];

const css = squareCss(
  "crossing",
  6,
  `
  0%, 100% { opacity: 1; }
  20% { opacity: 0.55; }
  48%, 84% { opacity: 0.15; }
`,
  "linear"
);

export function Crossing(props: SpinnerProps) {
  return <SquareSpinner css={css} name="crossing" props={props} rows={ROWS} />;
}
