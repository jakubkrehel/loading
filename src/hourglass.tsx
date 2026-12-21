import { hourglass } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("hourglass", hourglass);

export function Hourglass(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
