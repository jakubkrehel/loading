import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [11, 12, 13, 4],
  [10, 15, 14, 5],
  [9, 8, 7, 6],
];

const css = squareCss(
  "spiral",
  32,
  `
  0%, 52%, 100% { opacity: 1; }
  56%, 96% { opacity: 0.14; }
`
);

export function Spiral(props: SpinnerProps) {
  return <SquareSpinner css={css} name="spiral" props={props} rows={ROWS} />;
}
