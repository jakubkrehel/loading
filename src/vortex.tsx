import { vortex } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("vortex", vortex);

export function Vortex(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
