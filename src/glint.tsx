import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 5, 11, 7],
  [10, 14, 2, 12],
  [4, 8, 6, 15],
  [13, 1, 9, 3],
];

const css = squareCss(
  "glint",
  16,
  `
  0%, 100% { opacity: 1; transform: scale(1); }
  26%, 88% { opacity: 0.15; transform: scale(0.6); }
`
);

export function Glint(props: SpinnerProps) {
  return <SquareSpinner css={css} name="glint" props={props} rows={ROWS} />;
}
