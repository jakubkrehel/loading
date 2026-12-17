import { SpinnerFrame } from "./frame";
import { ease, matrix, wave, wrap } from "./pixels";
import type { SpinnerProps } from "./types";

const css = matrix(
  "hourglass",
  12,
  (x, y, t) => {
    const u = Math.abs(x);
    const v = Math.abs(y);
    if (u > v) {
      return 0;
    }
    const time = 2 * wrap(t);
    const row = time < 1 ? y : -y;
    const flow = wrap(time);
    if (row === 0) {
      return 0.25 + 0.75 * wave(2 * time);
    }
    const order = v === 1 ? 0.15 * u : 0.32 + 0.15 * u;
    const pour = ease((flow - order) / 0.36);
    return row < 0 ? 1 - pour : pour;
  },
  0.07
);

export function Hourglass(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="hourglass" props={props}>
      <span className="ld-hourglass-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
