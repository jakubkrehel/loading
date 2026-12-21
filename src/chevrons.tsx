import { fadeCss } from "./fade";
import { renderSpinner, step } from "./frame";
import { CHEVRONS } from "./geometry";
import type { SpinnerProps } from "./types";

const css = `
${fadeCss("chevrons", "chevron", CHEVRONS.length, { dim: 0.2, rest: 0.6 })}
`;

export const drawing = {
  name: "chevrons",
  css,
  artwork() {
    return (
      <svg
        className="ld2-chevrons-drawing"
        fill="none"
        role="presentation"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        {CHEVRONS.map((x, index) => (
          <path
            className="ld2-chevrons-chevron"
            d={`M${x} 6.5l5.5 5.5-5.5 5.5`}
            key={x}
            style={step(index)}
          />
        ))}
      </svg>
    );
  },
} as const;

export function Chevrons(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
