import { SpinnerFrame } from "./frame";
import { ease, pixels, squareCoverage, sweep } from "./pixels";
import type { SpinnerProps } from "./types";

const css = pixels("glyph", 48, (x, y, t) => {
  const col = Math.round(x / 4.25);
  const row = Math.round(y / 4.25);
  const radius = Math.abs(col) + Math.abs(row);
  const marks = [
    col === 0 || row === 0,
    radius === 2,
    Math.abs(col) === Math.abs(row),
    Math.max(Math.abs(col), Math.abs(row)) === 2,
  ];
  const phase = 4 * t + 0.12 * radius;
  const i = Math.floor(phase);
  const a = Number(marks[i % 4]);
  const b = Number(marks[(i + 1) % 4]);
  const side = (3 + 11 * (a + (b - a) * ease(phase - i))) / 4;
  return squareCoverage(x - col * 4.25, y - row * 4.25, side) * sweep(x, y, t);
});

export function Glyph(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css()} name="glyph" props={props}>
      <span className="ld-glyph-drawing">
        <span />
      </span>
    </SpinnerFrame>
  );
}
