import { circuit } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("circuit", circuit);

export function Circuit(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
