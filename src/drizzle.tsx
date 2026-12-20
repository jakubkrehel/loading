import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern(
  "drizzle",
  [
    [0, 6, 3, 8, 4],
    [2, 8, 5, 0, 6],
    [4, 0, 7, 2, 8],
    [6, 2, 9, 4, 0],
    [8, 4, 1, 6, 2],
  ],
  { dim: 0.1, length: 5 }
);

export function Drizzle(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
