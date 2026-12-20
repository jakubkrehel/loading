import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 1, 2, 3],
  [3, 2, 1, 0],
  [0, 1, 2, 3],
  [3, 2, 1, 0],
];

const css = squareCss(
  "loom",
  4,
  `
  0%, 100% { opacity: 1; }
  55%, 75% { opacity: 0.13; }
`,
  "linear"
);

export function Loom(props: SpinnerProps) {
  return <SquareSpinner css={css} name="loom" props={props} rows={ROWS} />;
}
