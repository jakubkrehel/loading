import { SpinnerFrame } from "./frame";
import { cos, matrix, sin } from "./pixels";
import type { SpinnerProps } from "./types";

const css = matrix("knot", 16, (x, y, t) => {
  const dx = Math.abs(x) - Math.abs(1.84 * cos(t));
  const dy = y - 1.7 * sin(t * 2);
  return Math.exp(-(dx * dx + dy * dy) / 1.64);
});

export function Knot(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="knot" props={props}>
      <span className="ld-knot-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
