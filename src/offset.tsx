import { offset } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Offset(props: SpinnerProps) {
  return <PixelSpinner mask={offset} name="offset" props={props} />;
}
