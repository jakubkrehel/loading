import { SpinnerFrame } from "./frame";
import { angle, beam, pixels } from "./pixels";
import type { SpinnerProps } from "./types";

const css = pixels(
  "lissajous",
  36,
  (x, y, t) => {
    const u = x / 11;
    const curve = 14.5 * u * Math.sqrt(Math.max(0, 1 - u * u));
    const r = Math.min(Math.abs(y - curve), Math.abs(y + curve));
    const end = Math.hypot(Math.abs(x) - 6.8, y / 1.72);
    const onCurve = Math.abs(x) > 8 ? Math.abs(end - 4.2) < 0.86 : r < 1.4;
    return onCurve ? beam(t - angle(Math.abs(x) - 5.5, y)) : 0;
  },
  23
);

export function Lissajous(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="lissajous" props={props}>
      <span className="ld-lissajous-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
