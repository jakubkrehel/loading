import { SpinnerFrame } from "./frame";
import { matrix } from "./pixels";
import type { SpinnerProps } from "./types";

const css = matrix(
  "cipher",
  4,
  (x, y, t) => {
    const u = Math.abs(x);
    const v = Math.abs(y);
    const marks = [
      u === v || u + v === 3,
      u + v === 2 || u + v === 0,
      u === 0 || v === 0 || u + v === 4,
      (u === 2 && v !== 0) || (v === 2 && u !== 0),
    ];
    return Number(marks[Math.floor(4 * t)]);
  },
  0.065
);

export function Cipher(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="cipher" props={props}>
      <span className="ld-cipher-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
