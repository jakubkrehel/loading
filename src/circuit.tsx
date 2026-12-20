import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "circuit",
  [
    [0, 1, 2, 3],
    [11, null, null, 4],
    [10, null, null, 5],
    [9, 8, 7, 6],
  ],
  { dim: 0.14, length: 11 }
);

export function Circuit(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
