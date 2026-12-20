import { SquareSpinner } from "./frame";
import { squareTrailCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [3, 2, 1, 0],
  [0, 1, 2, 3],
  [3, 2, 1, 0],
];

const css = squareTrailCss("loom", 4, { dim: 0.13, length: 2 });

export function Loom(props: SpinnerProps) {
  return <SquareSpinner css={css} name="loom" props={props} rows={ROWS} />;
}
