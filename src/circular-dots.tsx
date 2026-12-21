import { fadeCss } from "./fade";
import { renderSpinner, step } from "./frame";
import type { SpinnerProps } from "./types";

const DOTS = [
  [8, 1.5],
  [12.5962, 3.4038],
  [14.5, 8],
  [12.5962, 12.5962],
  [8, 14.5],
  [3.4038, 12.5962],
  [1.5, 8],
  [3.4038, 3.4038],
] as const;

const css = `
${fadeCss("circular-dots", "dot", DOTS.length, { dim: 0.2, rest: 0.6 })}
`;

export const drawing = {
  name: "circular-dots",
  css,
  artwork() {
    return (
      <svg
        className="ld2-circular-dots-drawing"
        fill="currentColor"
        role="presentation"
        viewBox="0 0 16 16"
      >
        {DOTS.map(([cx, cy], index) => (
          <circle
            className="ld2-circular-dots-dot"
            cx={cx}
            cy={cy}
            key={`${cx}-${cy}`}
            r="1.5"
            style={step(index)}
          />
        ))}
      </svg>
    );
  },
} as const;

export function CircularDots(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
