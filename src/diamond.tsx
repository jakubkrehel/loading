import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "diamond",
  [
    [null, null, 0, null, null],
    [null, 3, null, 1, null],
    [2, null, null, null, 2],
    [null, 1, null, 3, null],
    [null, null, 0, null, null],
  ],
  { dim: 0.2, length: 2 }
);

export function Diamond(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
