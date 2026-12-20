import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "echo",
  [
    [2, 2, 2, 2, 2],
    [2, 1, 1, 1, 2],
    [2, 1, 0, 1, 2],
    [2, 1, 1, 1, 2],
    [2, 2, 2, 2, 2],
  ],
  { clearBeforeRepeat: true, dim: 0.12, length: 2 }
);

export function Echo(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
