import { echo } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("echo", echo);

export function Echo(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
