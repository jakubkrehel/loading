import { loom } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("loom", loom);

export function Loom(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
