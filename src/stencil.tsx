import { SpinnerFrame } from "./frame";
import { lines, pixels, wave } from "./pixels";
import type { SpinnerProps } from "./types";

const css = pixels("stencil", 48, (x, y, t) => {
  const a = Math.abs(x) + Math.abs(y);
  const b = Math.max(Math.abs(x), Math.abs(y));
  const radius = b + (a - b) * wave(t);
  return radius < 10.4 ? lines(radius - 1.65, 2 * t - (x + y) / 52, 4) : 0;
});

export function Stencil(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="stencil" props={props}>
      <span className="ld-stencil-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
