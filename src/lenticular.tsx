import { lenticular } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("lenticular", lenticular);

export function Lenticular(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
