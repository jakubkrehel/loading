import { SpinnerFrame } from "./frame";
import { angle, pixels, wave, wrap } from "./pixels";
import type { SpinnerProps } from "./types";

const css = pixels("vortex", 40, (x, y, t, b) => {
  const r = Math.hypot(x, y);
  const phase = 2 * angle(x, y) + r / 6 - t;
  if (r > 10.5) {
    return 0;
  }
  return wrap(phase) < 0.14 ? 1 : Number(wave(phase) ** 2 > b);
});

export function Vortex(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="vortex" props={props}>
      <span className="ld-vortex-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
