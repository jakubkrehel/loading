import { fadeCss } from "./fade";
import { renderSpinner, step } from "./frame";
import { SIZE, STEP_VAR } from "./motion";
import type { SpinnerProps } from "./types";

const BARS = Array.from({ length: 12 }, (_, index) => index);

const css = `
.ld2-classic-inner {
  display: block;
  position: relative;
  top: 50%;
  left: 50%;
  width: ${SIZE};
  height: ${SIZE};
}

.ld2-classic-bar {
  position: absolute;
  top: -4%;
  left: -12%;
  width: 24%;
  height: 8%;
  background: currentColor;
  border-radius: 6px;
  transform: rotate(calc(var(${STEP_VAR}) * 30deg)) translate(146%);
}

${fadeCss("classic", "bar", BARS.length, { dim: 0.15, rest: 0.5 })}
`;

export const drawing = {
  name: "classic",
  css,
  artwork() {
    return (
      <span className="ld2-classic-drawing">
        <span className="ld2-classic-inner">
          {BARS.map((bar) => (
            <span className="ld2-classic-bar" key={bar} style={step(bar)} />
          ))}
        </span>
      </span>
    );
  },
} as const;

export function Classic(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
