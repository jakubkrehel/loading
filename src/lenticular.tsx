import { lenticular } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Lenticular(props: SpinnerProps) {
  return <PixelSpinner mask={lenticular} name="lenticular" props={props} />;
}
