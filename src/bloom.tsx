import { bloom } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("bloom", bloom);

export function Bloom(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
