import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "loom",
  [
    [0, 1, 2, 3],
    [3, 2, 1, 0],
    [0, 1, 2, 3],
    [3, 2, 1, 0],
  ],
  { dim: 0.13, length: 2 }
);

export function Loom(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
