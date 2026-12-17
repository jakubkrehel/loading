import { stencil } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Stencil(props: SpinnerProps) {
  return <PixelSpinner mask={stencil} name="stencil" props={props} />;
}
