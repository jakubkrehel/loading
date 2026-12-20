import { SquareSpinner } from "./frame";
import { squareTrailCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [15, 6, 5, 4],
  [14, 7, 8, 9],
  [13, 12, 11, 10],
];

const css = squareTrailCss("slalom", 16, { dim: 0.12, length: 4 });

export function Slalom(props: SpinnerProps) {
  return <SquareSpinner css={css} name="slalom" props={props} rows={ROWS} />;
}
