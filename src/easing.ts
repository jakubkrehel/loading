import {
  animation,
  CYCLES_PER_ITERATION,
  iteration,
  type SpinnerName,
} from "./motion";
import { DEFAULT_EASING, type Easing } from "./options";

export type { EasingProps } from "./options";

export function spinClass(
  name: SpinnerName,
  easing: Easing = DEFAULT_EASING,
  prefix?: string
): string {
  const base = `ld2-${name}-spin`;
  const spin = easing === "linear" ? base : `${base} ${base}-${easing}`;
  return prefix ? `${prefix} ${spin}` : spin;
}

const ROTATE = `to {
    transform: rotate(360deg);
  }`;

function turnsCss(name: SpinnerName): string {
  const spin = `.ld2-${name}-spin`;
  return `
${spin}:where(:not(${spin}-ease-in-out, ${spin}-stacked)) {
  animation-name: ld2-${name}-turns;
  animation-duration: ${iteration(name)};
}

@keyframes ld2-${name}-turns {
  to {
    transform: rotate(${CYCLES_PER_ITERATION}turn);
  }
}
`;
}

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
${turn === ROTATE ? turnsCss(name) : ""}`;
}
