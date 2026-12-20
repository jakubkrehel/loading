import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "ribbon",
  [
    [2, 3, 4, 5, 6],
    [1, 2, 3, 4, 5],
    [0, 1, 2, 3, 4],
    [1, 2, 3, 4, 5],
    [2, 3, 4, 5, 6],
  ],
  { clearBeforeRepeat: true, dim: 0.12, length: 2 }
);

export function Ribbon(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
