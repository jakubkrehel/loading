import { vault } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Vault(props: SpinnerProps) {
  return <PixelSpinner mask={vault} name="vault" props={props} />;
}
