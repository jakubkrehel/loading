import { ribbon } from "../artwork/squares";
import { renderSpinner, squareDrawing } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

export const drawing = squareDrawing(squarePattern("ribbon", ribbon));

export function Ribbon(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
