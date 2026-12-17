import { SpinnerFrame } from "./frame";
import { cos, pixels, sin } from "./pixels";
import type { SpinnerProps } from "./types";

const css = pixels("offset", 32, (x, y, t, b) => {
  const u = x * cos(t) - y * sin(t);
  return Math.abs(x) + Math.abs(y) < 13 ? Number((u + 9) / 18 > b) : 0;
});

export function Offset(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="offset" props={props}>
      <span className="ld-offset-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
