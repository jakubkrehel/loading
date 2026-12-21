import { flare } from "../artwork/squares";
import { renderSpinner, squareDrawing } from "./frame";
import { squarePattern } from "./squares";
import type { SpinnerProps } from "./types";

export const drawing = squareDrawing(squarePattern("flare", flare));

export function Flare(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
