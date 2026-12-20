import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [11, null, null, 4],
  [10, null, null, 5],
  [9, 8, 7, 6],
];

const css = squareCss(
  "circuit",
  12,
  `
  from { opacity: 1; }
  to { opacity: 0.14; }
`,
  "linear"
);

export function Circuit(props: SpinnerProps) {
  return <SquareSpinner css={css} name="circuit" props={props} rows={ROWS} />;
}
