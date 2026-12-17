import { cipher } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Cipher(props: SpinnerProps) {
  return <PixelSpinner mask={cipher} name="cipher" props={props} />;
}
