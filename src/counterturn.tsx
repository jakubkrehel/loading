import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "counterturn",
  [
    [0, 1, 2, 3],
    [11, 0, 9, 4],
    [10, 3, 6, 5],
    [9, 8, 7, 6],
  ],
  { dim: 0.12, length: 5 }
);

export function Counterturn(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
