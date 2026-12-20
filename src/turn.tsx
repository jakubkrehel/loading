import { SquareSpinner } from "./frame";
import { animation, STEP_VAR } from "./motion";
import { CLOCKWISE_CORNERS } from "./squares";
import type { SpinnerProps } from "./types";

const css = `
.ld2-turn-cell {
  rotate: calc(var(${STEP_VAR}) * 90deg);
  ${animation("turn", "ld2-turn-step", "cubic-bezier(0.65, 0, 0.35, 1)")}
}

@keyframes ld2-turn-step {
  0%, 6% { transform: translateX(0); }
  44%, 56% { transform: translateX(var(--ld-pitch)); }
  94%, 100% { transform: translateX(calc(2 * var(--ld-pitch))); }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-turn-cell {
    transform: translateX(var(--ld-pitch));
  }
}
`;

export function Turn(props: SpinnerProps) {
  return (
    <SquareSpinner
      css={css}
      name="turn"
      props={props}
      rows={CLOCKWISE_CORNERS}
    />
  );
}
