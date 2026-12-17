import { SpinnerFrame } from "./frame";
import { angle, matrix, trail, wave } from "./pixels";
import type { SpinnerProps } from "./types";

const css = matrix(
  "beacon",
  8,
  (x, y, t) => {
    if (!x && !y) {
      return 0.1 + 0.3 * wave(t * 2);
    }
    return trail(t - angle(x, y), 0.11, 0.58);
  },
  0.14
);

export function Beacon(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="beacon" props={props}>
      <span className="ld-beacon-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
