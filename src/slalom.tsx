import { slalom } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("slalom", slalom);

export function Slalom(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
