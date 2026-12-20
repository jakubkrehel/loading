import { ribbon } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("ribbon", ribbon);

export function Ribbon(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
