import { SpinnerFrame } from "./frame";
import { angle, lines, pixels } from "./pixels";
import type { SpinnerProps } from "./types";

const css = pixels(
  "portal",
  32,
  (x, y, t) => {
    const width = Math.hypot(x, y * 1.3);
    return width < 11.6 ? lines(width - 3.8, t - angle(x, y)) : 0;
  },
  23
);

export function Portal(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="portal" props={props}>
      <span className="ld-portal-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
