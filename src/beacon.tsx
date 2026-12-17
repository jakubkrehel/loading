import { beacon } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Beacon(props: SpinnerProps) {
  return <PixelSpinner mask={beacon} name="beacon" props={props} />;
}
