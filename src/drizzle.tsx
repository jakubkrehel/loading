import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "drizzle",
  [
    [0, 6, 3, 8, 5],
    [2, 8, 5, 0, 7],
    [4, 0, 7, 2, 9],
    [6, 2, 9, 4, 1],
    [8, 4, 1, 6, 3],
  ],
  { dim: 0.1, length: 5 }
);

export function Drizzle(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
