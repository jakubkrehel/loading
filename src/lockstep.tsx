import { lockstep } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Lockstep(props: SpinnerProps) {
  return <PixelSpinner mask={lockstep} name="lockstep" props={props} />;
}
