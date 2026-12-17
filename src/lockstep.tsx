import { SpinnerFrame } from "./frame";
import { ease, pixels, squareCoverage, sweep } from "./pixels";
import type { SpinnerProps } from "./types";

const corners = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];

const css = pixels("lockstep", 48, (x, y, t) => {
  const phase = t * 4;
  const step = Math.floor(phase);
  let light = 0;
  for (let i = 0; i < 3; i++) {
    const offset = ease((phase - step) * 2.52 - (2 - i) * 0.75);
    const a = corners[(step + i) % 4];
    const b = corners[(step + i + 1) % 4];
    const center = (j: number) => 5 + 2.5 * (a[j] + (b[j] - a[j]) * offset);
    const dx = Math.abs(x) - center(0);
    const dy = Math.abs(y) - center(1);
    light = Math.max(light, squareCoverage(dx, dy, 3.75));
  }
  return light * sweep(x, y, t);
});

export function Lockstep(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="lockstep" props={props}>
      <span className="ld-lockstep-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
