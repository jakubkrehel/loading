import { counterturn } from "../artwork/squares";
import { renderSpinner, squareDrawing } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

export const drawing = squareDrawing(squarePattern("counterturn", counterturn));

export function Counterturn(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
