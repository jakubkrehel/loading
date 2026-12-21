import { glyph } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("glyph", glyph);

export function Glyph(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
