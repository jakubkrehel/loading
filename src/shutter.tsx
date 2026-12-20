import { SquareSpinner } from "./frame";
import { STEP_VAR } from "./motion";
import { squareCss } from "./squares";
import type { SpinnerProps } from "./types";

const ROWS = [
  [0, 0, 0, null],
  [1, 1, 1, null],
  [0, 0, 0, null],
  [1, 1, 1, null],
];

const css = `
@media (prefers-reduced-motion: reduce) {
  .ld2-shutter-cell {
    transform: translateX(calc(var(${STEP_VAR}) * var(--ld-pitch)));
  }
}
${squareCss(
  "shutter",
  2,
  `
  0%, 12%, 100% { transform: translateX(0); }
  50%, 62% { transform: translateX(var(--ld-pitch)); }
`,
  "cubic-bezier(0.65, 0, 0.35, 1)"
)}
`;

export function Shutter(props: SpinnerProps) {
  return <SquareSpinner css={css} name="shutter" props={props} rows={ROWS} />;
}
