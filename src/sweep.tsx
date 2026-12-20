import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "sweep",
  [
    [14, 15, 0, 1, 2],
    [13, 14, 0, 2, 3],
    [12, 12, "fixed", 4, 4],
    [11, 10, 8, 6, 5],
    [10, 9, 8, 7, 6],
  ],
  { dim: 0.1, length: 6 }
);

export function Sweep(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
