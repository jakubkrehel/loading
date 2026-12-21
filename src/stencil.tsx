import { stencil } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("stencil", stencil);

export function Stencil(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
