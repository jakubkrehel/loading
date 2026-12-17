import { SpinnerFrame } from "./frame";
import { cos, pixels, sin } from "./pixels";
import type { SpinnerProps } from "./types";

const css = pixels("umbra", 36, (x, y, t, b) => {
  const r = Math.hypot(x, y);
  const shade = Math.hypot(x - 6 * cos(t), y - 5 * sin(t));
  return r < 10.1 ? Number((shade - 2) / 10 > b) : 0;
});

export function Umbra(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="umbra" props={props}>
      <span className="ld-umbra-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
