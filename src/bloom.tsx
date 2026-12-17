import { SpinnerFrame } from "./frame";
import { angle, cos, matrix } from "./pixels";
import type { SpinnerProps } from "./types";

const css = matrix(
  "bloom",
  12,
  (x, y, t) => {
    const r = Math.hypot(x, y);
    const petals = r ? cos(4 * angle(x, y) - t) : 0;
    const radius = 2.15 + petals * 0.93;
    return Math.exp(-(((r - radius) / 0.98) ** 2));
  },
  0.055,
  7
);

export function Bloom(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="bloom" props={props}>
      <span className="ld-bloom-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
