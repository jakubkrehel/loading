import { umbra } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("umbra", umbra);

export function Umbra(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
