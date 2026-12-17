import { fadeCss } from "./fade";
import { SpinnerFrame, step } from "./frame";
import type { SpinnerProps } from "./types";

const CHEVRONS = [3.75, 9.25, 14.75];

const css = `
${fadeCss("chevrons", "chevron", CHEVRONS.length, { dim: 0.2, rest: 0.6 })}
`;

export function Chevrons(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css} name="chevrons" props={props}>
      <svg
        className="ld-chevrons-drawing"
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
            className="ld-chevrons-chevron"
            d={`M${x} 6.5l5.5 5.5-5.5 5.5`}
            key={x}
            style={step(index)}
          />
        ))}
      </svg>
    </SpinnerFrame>
  );
}
