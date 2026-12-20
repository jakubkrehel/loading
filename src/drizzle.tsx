import { drizzle } from "../artwork/squares";
import { SquareSpinner } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

const pattern = squarePattern("drizzle", drizzle);

export function Drizzle(props: SpinnerProps) {
  return <SquareSpinner pattern={pattern} props={props} />;
}
