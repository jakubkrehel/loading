import { tide } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Tide(props: SpinnerProps) {
  return <PixelSpinner mask={tide} name="tide" props={props} />;
}
