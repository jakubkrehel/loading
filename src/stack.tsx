import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [2, 2, 2],
  [1, 1, 1],
  [0, 0, 0],
];

const css = squareCss(
  "stack",
  5,
  `
  0%, 42%, 100% { opacity: 1; transform: scale(1); }
  62%, 79% { opacity: 0.2; transform: scale(0.55); }
`
);

export function Stack(props: SpinnerProps) {
  return <SquareSpinner css={css} name="stack" props={props} rows={ROWS} />;
}
