import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, null, null],
  [null, null, 3, 2, 1],
  [2, 3, 4, null, null],
  [null, null, 5, 4, 3],
  [4, 5, 6, null, null],
];

const css = squareCss(
  "zipper",
  7,
  `
  0%, 100% { opacity: 1; }
  36%, 87% { opacity: 0.16; }
`
);

export function Zipper(props: SpinnerProps) {
  return <SquareSpinner css={css} name="zipper" props={props} rows={ROWS} />;
}
