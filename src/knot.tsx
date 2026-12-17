import { knot } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Knot(props: SpinnerProps) {
  return <PixelSpinner mask={knot} name="knot" props={props} />;
}
