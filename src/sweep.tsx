import { sweep } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("sweep", sweep);

export function Sweep(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
