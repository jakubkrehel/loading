import { pinwheel } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Pinwheel(props: SpinnerProps) {
  return <PixelSpinner mask={pinwheel} name="pinwheel" props={props} />;
}
