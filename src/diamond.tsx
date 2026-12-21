import { diamond } from "../artwork/squares";
import { renderSpinner, squareDrawing } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

export const drawing = squareDrawing(squarePattern("diamond", diamond));

export function Diamond(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
