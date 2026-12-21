import { pinwheel } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("pinwheel", pinwheel);

export function Pinwheel(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
