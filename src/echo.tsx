import { SquareSpinner } from "./frame";
import { squareTrailCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [2, 2, 2, 2, 2],
  [2, 1, 1, 1, 2],
  [2, 1, 0, 1, 2],
  [2, 1, 1, 1, 2],
  [2, 2, 2, 2, 2],
];

const css = squareTrailCss("echo", 3, { dim: 0.12, length: 2 });

export function Echo(props: SpinnerProps) {
  return <SquareSpinner css={css} name="echo" props={props} rows={ROWS} />;
}
