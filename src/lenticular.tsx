import { SpinnerFrame } from "./frame";
import { cos, lines, pixels, sin } from "./pixels";
import type { SpinnerProps } from "./types";

const css = pixels("lenticular", 48, (x, y, t) => {
  const u = x * cos(t) + y * sin(t);
  const v = y * cos(t) - x * sin(t);
  const r = Math.hypot(u + 1.8 * cos(t), v);
  if (r > 10.35) {
    return 0;
  }
  return lines(v + 0.035 * u * u, t - u / 43, 8);
});

export function Lenticular(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="lenticular" props={props}>
      <span className="ld-lenticular-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
