import { fadeCss } from "./fade";
import { SpinnerFrame, step } from "./frame";
import { LOADING_BLOCK, LOADING_SEGMENTS } from "./geometry";
import type { SpinnerProps } from "./types";

const css = `
${fadeCss("loading", "segment", LOADING_SEGMENTS.length, { dim: 0.2, rest: 0.6 })}
`;

export function Loading(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css} name="loading" props={props}>
      <svg
        className="ld2-loading-drawing"
        fill="currentColor"
        role="presentation"
        viewBox="0 0 15 15"
      >
        {LOADING_SEGMENTS.map(({ x, y }, segment) => (
          <path
            className="ld2-loading-segment"
            d={LOADING_BLOCK}
            key={`${x}-${y}`}
            style={step(segment)}
            transform={`translate(${x} ${y})`}
          />
        ))}
      </svg>
    </SpinnerFrame>
  );
}
