import { umbra } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Umbra(props: SpinnerProps) {
  return <PixelSpinner mask={umbra} name="umbra" props={props} />;
}
