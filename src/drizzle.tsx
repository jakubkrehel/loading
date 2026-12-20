import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 6, 3, 8, 4],
  [2, 8, 5, 0, 6],
  [4, 0, 7, 2, 8],
  [6, 2, 9, 4, 0],
  [8, 4, 1, 6, 2],
];

const css = squareCss(
  "drizzle",
  10,
  `
  0%, 100% { opacity: 1; }
  20% { opacity: 0.46; }
  48%, 88% { opacity: 0.1; }
`,
  "linear"
);

export function Drizzle(props: SpinnerProps) {
  return <SquareSpinner css={css} name="drizzle" props={props} rows={ROWS} />;
}
