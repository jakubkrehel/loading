import { SquareSpinner } from "./frame";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [3, null, 1, null, 3],
  [null, 2, 0, 2, null],
  [1, 0, "fixed", 0, 1],
  [null, 2, 0, 2, null],
  [3, null, 1, null, 3],
] as const;

const css = squareCss(
  "flare",
  4,
  `
  0%, 100% { opacity: 1; transform: scale(1); }
  42%, 82% { opacity: 0.18; transform: scale(0.64); }
`
);

export function Flare(props: SpinnerProps) {
  return <SquareSpinner css={css} name="flare" props={props} rows={ROWS} />;
}
