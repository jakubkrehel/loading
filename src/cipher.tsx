import { cipher } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("cipher", cipher);

export function Cipher(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
