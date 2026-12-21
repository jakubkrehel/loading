import { lockstep } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("lockstep", lockstep);

export function Lockstep(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
