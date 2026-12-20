import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [3, 0, 1],
  [2, "fixed", 2],
  [1, 0, 3],
] as const;

const css = squareCss(
  "pivot",
  4,
  `
  0%, 10%, 100% { opacity: 1; }
  25%, 85% { opacity: 0.16; }
`
);

export function Pivot(props: SpinnerProps) {
  return <SquareSpinner css={css} name="pivot" props={props} rows={ROWS} />;
}
