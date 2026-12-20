import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [null, 3, 0, 1, null],
  [2, null, null, null, 2],
  [1, null, null, null, 3],
  [0, null, null, null, 0],
  [null, 3, 2, 1, null],
];

const css = squareCss(
  "halo",
  4,
  `
  0%, 100% { opacity: 1; }
  25% { opacity: 0.48; }
  56%, 76% { opacity: 0.14; }
`,
  "linear"
);

export function Halo(props: SpinnerProps) {
  return <SquareSpinner css={css} name="halo" props={props} rows={ROWS} />;
}
