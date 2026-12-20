import { SquareSpinner } from "./frame";
import { animation, STEP_VAR } from "./motion";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, null, null, 1],
  [null, null, null, null],
  [null, null, null, null],
  [3, null, null, 2],
];

const css = `
.ld2-turn-cell {
  rotate: calc(var(${STEP_VAR}) * 90deg);
  ${animation("turn", "ld2-turn-step", "cubic-bezier(0.65, 0, 0.35, 1)")}
}

@keyframes ld2-turn-step {
  0%, 4% { transform: translateX(0); }
  29%, 37% { transform: translateX(var(--ld-pitch)); }
  63%, 71% { transform: translateX(calc(2 * var(--ld-pitch))); }
  96%, 100% { transform: translateX(calc(3 * var(--ld-pitch))); }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-turn-cell {
    transform: translateX(var(--ld-pitch));
  }
}
`;

export function Turn(props: SpinnerProps) {
  return <SquareSpinner css={css} name="turn" props={props} rows={ROWS} />;
}
