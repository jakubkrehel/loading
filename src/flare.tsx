import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "flare",
  [
    [3, null, 1, null, 3],
    [null, 2, 0, 2, null],
    [1, 0, "fixed", 0, 1],
    [null, 2, 0, 2, null],
    [3, null, 1, null, 3],
  ],
  {
    keyframes: `
  0%, 100% { opacity: 1; }
  42%, 82% { opacity: 0.18; }
`,
  }
);

export function Flare(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
