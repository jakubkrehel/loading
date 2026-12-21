import { offset } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("offset", offset);

export function Offset(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
