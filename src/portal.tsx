import { portal } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Portal(props: SpinnerProps) {
  return <PixelSpinner mask={portal} name="portal" props={props} />;
}
