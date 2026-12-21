import { slalom } from "../artwork/squares";
import { renderSpinner, squareDrawing } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

export const drawing = squareDrawing(squarePattern("slalom", slalom));

export function Slalom(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
