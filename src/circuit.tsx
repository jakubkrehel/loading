import { circuit } from "../artwork/squares";
import { renderSpinner, squareDrawing } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

export const drawing = squareDrawing(squarePattern("circuit", circuit));

export function Circuit(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
