import { SquareSpinner } from "./frame";
import { squareTrailCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [11, null, null, 4],
  [10, null, null, 5],
  [9, 8, 7, 6],
];

const css = squareTrailCss("circuit", 12, { dim: 0.14, length: 11 });

export function Circuit(props: SpinnerProps) {
  return <SquareSpinner css={css} name="circuit" props={props} rows={ROWS} />;
}
