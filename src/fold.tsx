import { SquareSpinner } from "./frame";
import { animation, STEP_VAR, stagger } from "./motion";
import { CLOCKWISE_CORNERS } from "./squares";
import type { SpinnerProps } from "./types";

const css = `
.ld2-fold-cell {
  --ld-inset: calc(var(--ld-pitch) * 0.54);
  rotate: calc(var(${STEP_VAR}) * 90deg);
  ${animation("fold", "ld2-fold-in", "cubic-bezier(0.65, 0, 0.35, 1)")}
  animation-delay: calc(${stagger("fold", 4)} * 2);
}

@keyframes ld2-fold-in {
  0%, 12%, 100% { opacity: 1; transform: translate(0, 0) scale(1); }
  50%, 62% {
    opacity: 0.48;
    transform: translate(var(--ld-inset), var(--ld-inset)) scale(0.46);
  }
}
`;

export function Fold(props: SpinnerProps) {
  return (
    <SquareSpinner
      css={css}
      name="fold"
      props={props}
      rows={CLOCKWISE_CORNERS}
    />
  );
}
