import { lissajous } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("lissajous", lissajous);

export function Lissajous(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
