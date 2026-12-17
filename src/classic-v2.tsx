import { fadeCss } from "./fade";
import { SpinnerStyle, spinnerRoot, step } from "./frame";
import type { SpinnerProps } from "./types";

const TICKS = [0, 45, 90, 135, 180, 225, 270, 315];

const css = `
${fadeCss("classic-v2", "tick", TICKS.length, { dim: 0.4, rest: 0.5 })}
`;

export function ClassicV2(props: SpinnerProps) {
  return (
    <>
      <SpinnerStyle name="classic-v2">{css}</SpinnerStyle>
      <svg
        {...spinnerRoot("classic-v2", props)}
        fill="currentColor"
        role="presentation"
        viewBox="0 0 16 16"
      >
        {TICKS.map((angle, index) => (
          <rect
            className="ld-classic-v2-tick"
            height="4"
            key={angle}
            rx={2 / 3}
            style={step(index)}
            transform={`rotate(${angle} 8 8)`}
            width={4 / 3}
            x={8 - 2 / 3}
          />
        ))}
      </svg>
    </>
  );
}
