import { diamond } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("diamond", diamond);

export function Diamond(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
