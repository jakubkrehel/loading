import { SquareSpinner } from "./frame";
import { squareTrailCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [11, 0, 9, 4],
  [10, 3, 6, 5],
  [9, 8, 7, 6],
];

const css = squareTrailCss("counterturn", 12, { dim: 0.12, length: 5 });

export function Counterturn(props: SpinnerProps) {
  return (
    <SquareSpinner css={css} name="counterturn" props={props} rows={ROWS} />
  );
}
