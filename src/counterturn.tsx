import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [11, 0, 9, 4],
  [10, 3, 6, 5],
  [9, 8, 7, 6],
];

const css = squareCss(
  "counterturn",
  12,
  `
  0%, 100% { opacity: 1; }
  40%, 90% { opacity: 0.12; }
`,
  "linear"
);

export function Counterturn(props: SpinnerProps) {
  return (
    <SquareSpinner css={css} name="counterturn" props={props} rows={ROWS} />
  );
}
