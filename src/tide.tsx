import { SpinnerFrame } from "./frame";
import { matrix, trail } from "./pixels";
import type { SpinnerProps } from "./types";

const css = matrix("tide", 8, (x, y, t) =>
  trail(t + 0.25 - (Math.abs(x) + Math.abs(y)) / 4.5, 0.23, 0.5)
);

export function Tide(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="tide" props={props}>
      <span className="ld-tide-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
