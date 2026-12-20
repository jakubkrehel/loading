import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2],
  [1, 2, 0],
  [2, 0, 1],
];

const css = squareCss(
  "gleam",
  3,
  `
  0%, 100% { opacity: 1; }
  46%, 60% { opacity: 0.13; }
`
);

export function Gleam(props: SpinnerProps) {
  return <SquareSpinner css={css} name="gleam" props={props} rows={ROWS} />;
}
