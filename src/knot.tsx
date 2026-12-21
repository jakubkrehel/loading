import { knot } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("knot", knot);

export function Knot(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
