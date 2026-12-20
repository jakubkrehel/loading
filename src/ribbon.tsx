import { SquareSpinner } from "./frame";
import { squareTrailCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [2, 3, 4, 5, 6],
  [1, 2, 3, 4, 5],
  [0, 1, 2, 3, 4],
  [1, 2, 3, 4, 5],
  [2, 3, 4, 5, 6],
];

const css = squareTrailCss("ribbon", 7, { dim: 0.12, length: 2 });

export function Ribbon(props: SpinnerProps) {
  return <SquareSpinner css={css} name="ribbon" props={props} rows={ROWS} />;
}
