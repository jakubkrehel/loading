import { lissajous } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Lissajous(props: SpinnerProps) {
  return <PixelSpinner mask={lissajous} name="lissajous" props={props} />;
}
