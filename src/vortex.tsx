import { vortex } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Vortex(props: SpinnerProps) {
  return <PixelSpinner mask={vortex} name="vortex" props={props} />;
}
