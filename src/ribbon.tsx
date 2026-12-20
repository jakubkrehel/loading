import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [2, 3, 4, 5, 6],
  [1, 2, 3, 4, 5],
  [0, 1, 2, 3, 4],
  [1, 2, 3, 4, 5],
  [2, 3, 4, 5, 6],
];

const css = squareCss(
  "ribbon",
  7,
  `
  0%, 100% { opacity: 1; }
  34%, 84% { opacity: 0.12; }
`
);

export function Ribbon(props: SpinnerProps) {
  return <SquareSpinner css={css} name="ribbon" props={props} rows={ROWS} />;
}
