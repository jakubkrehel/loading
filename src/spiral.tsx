import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2],
  [7, 8, 3],
  [6, 5, 4],
];

const css = squareCss(
  "spiral",
  18,
  `
  0%, 54%, 100% { opacity: 1; }
  60%, 94% { opacity: 0.14; }
`
);

export function Spiral(props: SpinnerProps) {
  return <SquareSpinner css={css} name="spiral" props={props} rows={ROWS} />;
}
