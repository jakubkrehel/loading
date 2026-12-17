import { glyph } from "../artwork/masks";
import { PixelSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export function Glyph(props: SpinnerProps) {
  return <PixelSpinner mask={glyph} name="glyph" props={props} />;
}
