import { echo } from "../artwork/squares";
import { renderSpinner, squareDrawing } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

export const drawing = squareDrawing(squarePattern("echo", echo));

export function Echo(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
