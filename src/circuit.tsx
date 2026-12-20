import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2],
  [7, null, 3],
  [6, 5, 4],
];

const css = squareCss(
  "circuit",
  8,
  `
  from { opacity: 1; }
  to { opacity: 0.14; }
`,
  "linear"
);

export function Circuit(props: SpinnerProps) {
  return <SquareSpinner css={css} name="circuit" props={props} rows={ROWS} />;
}
