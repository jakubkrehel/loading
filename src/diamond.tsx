import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [null, null, 0, null, null],
  [null, 3, null, 1, null],
  [2, null, null, null, 2],
  [null, 1, null, 3, null],
  [null, null, 0, null, null],
];

const css = squareCss(
  "diamond",
  4,
  `
  0%, 100% { opacity: 1; }
  46%, 80% { opacity: 0.2; }
`
);

export function Diamond(props: SpinnerProps) {
  return <SquareSpinner css={css} name="diamond" props={props} rows={ROWS} />;
}
