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
  { dim: 0.18, length: 2 }
);

export function Flare(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
