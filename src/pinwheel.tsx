import { SpinnerFrame } from "./frame";
import { angle, matrix, wave } from "./pixels";
import type { SpinnerProps } from "./types";

const css = matrix("pinwheel", 12, (x, y, t) => {
  const r = Math.hypot(x, y);
  if (!r) {
    return 0.92;
  }
  return wave(t - 2 * angle(x, y) - 0.16 * r) ** 2;
});

export function Pinwheel(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="pinwheel" props={props}>
      <span className="ld-pinwheel-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
