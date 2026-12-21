import { beacon } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("beacon", beacon);

export function Beacon(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
