import { SquareSpinner } from "./frame";
import { squareTrailCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [null, null, 0, null, null],
  [null, 3, null, 1, null],
  [2, null, null, null, 2],
  [null, 1, null, 3, null],
  [null, null, 0, null, null],
];

const css = squareTrailCss("diamond", 4, { dim: 0.2, length: 2 });

export function Diamond(props: SpinnerProps) {
  return <SquareSpinner css={css} name="diamond" props={props} rows={ROWS} />;
}
