import { bloom } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Bloom(props: SpinnerProps) {
  return <PixelSpinner mask={bloom} name="bloom" props={props} />;
}
