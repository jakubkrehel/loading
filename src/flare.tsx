import { flare } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("flare", flare);

export function Flare(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
