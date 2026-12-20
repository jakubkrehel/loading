import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [1, 0, 0, 1],
  [2, null, null, 2],
  [3, null, null, 3],
  [4, 5, 5, 4],
];

const css = squareCss(
  "clasp",
  6,
  `
  0%, 100% { opacity: 1; }
  42%, 83% { opacity: 0.16; }
`
);

export function Clasp(props: SpinnerProps) {
  return <SquareSpinner css={css} name="clasp" props={props} rows={ROWS} />;
}
