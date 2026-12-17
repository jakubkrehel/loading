import { animation, type SpinnerName } from "./motion";

export type Easing = "linear" | "ease-in-out" | "stacked";

export const DEFAULT_EASING: Easing = "linear";

export interface EasingProps {
  easing?: Easing;
}

export function spinClass(
  name: SpinnerName,
  easing: Easing = DEFAULT_EASING
): string {
  const base = `ld2-${name}-spin`;
  return easing === "linear" ? base : `${base} ${base}-${easing}`;
}

const ROTATE = `to {
    transform: rotate(360deg);
  }`;

export function rotationCss(name: SpinnerName, turn = ROTATE): string {
  return `
.ld2-${name}-spin {
  transform-origin: center;
  ${animation(name, `ld2-${name}-rotate`, "linear")}
}

.ld2-${name}-spin-ease-in-out {
  animation-timing-function: ease-in-out;
}

.ld2-${name}-spin-stacked {
  animation-name: ld2-${name}-rotate, ld2-${name}-rotate;
  animation-timing-function: linear, ease-in-out;
  animation-composition: add;
}

@keyframes ld2-${name}-rotate {
  ${turn}
}
`;
}
