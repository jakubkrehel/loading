import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 5, 0, 5],
  [6, 1, 6, 1],
  [2, 7, 2, 7],
  [8, 3, 8, 3],
];

const css = squareCss(
  "quilt",
  10,
  `
  0%, 12%, 100% { opacity: 1; transform: scale(1); }
  50%, 62% { opacity: 0.2; transform: scale(0.42); }
`
);

export function Quilt(props: SpinnerProps) {
  return <SquareSpinner css={css} name="quilt" props={props} rows={ROWS} />;
}
