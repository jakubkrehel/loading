import { tide } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("tide", tide);

export function Tide(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
