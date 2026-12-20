import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [15, 6, 5, 4],
  [14, 7, 8, 9],
  [13, 12, 11, 10],
];

const css = squareCss(
  "slalom",
  16,
  `
  0%, 100% { opacity: 1; }
  25%, 95% { opacity: 0.12; }
`,
  "linear"
);

export function Slalom(props: SpinnerProps) {
  return <SquareSpinner css={css} name="slalom" props={props} rows={ROWS} />;
}
