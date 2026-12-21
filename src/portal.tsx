import { portal } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("portal", portal);

export function Portal(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
