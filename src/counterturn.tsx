import { counterturn } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("counterturn", counterturn);

export function Counterturn(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
