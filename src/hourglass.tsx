import { hourglass } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Hourglass(props: SpinnerProps) {
  return <PixelSpinner mask={hourglass} name="hourglass" props={props} />;
}
