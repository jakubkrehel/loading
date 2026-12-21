import { vault } from "../artwork/masks";
import { pixelDrawing, renderSpinner } from "./frame";
import type { SpinnerProps } from "./types";

export const drawing = pixelDrawing("vault", vault);

export function Vault(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
