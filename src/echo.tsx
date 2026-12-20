import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [2, 2, 2, 2, 2],
  [2, 1, 1, 1, 2],
  [2, 1, 0, 1, 2],
  [2, 1, 1, 1, 2],
  [2, 2, 2, 2, 2],
];

const css = squareCss(
  "echo",
  3,
  `
  0%, 100% { opacity: 1; }
  55%, 76% { opacity: 0.12; }
`
);

export function Echo(props: SpinnerProps) {
  return <SquareSpinner css={css} name="echo" props={props} rows={ROWS} />;
}
