import { cssVars, renderSpinner } from "./frame";
import { animation, SIZE } from "./motion";
import type { SpinnerProps } from "./types";

const BLOCKS = [
  { x: 1, y: 1 },
  { x: -1, y: 1 },
  { x: 1, y: -1 },
  { x: -1, y: -1 },
];

const GAP = 24;

const GAP_IN = 8;

const BLOCK = (100 - GAP) / 2;

const PULL = `${(((GAP - GAP_IN) / 2 / BLOCK) * 100).toFixed(1)}%`;

const css = `
.ld2-gather-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${GAP}%;
  width: 100%;
  height: 100%;
  ${animation("gather", "ld2-gather-turn", "ease-in-out")}
}

.ld2-gather-block {
  background: currentColor;
  border-radius: calc(${SIZE} * 0.14);
  ${animation("gather", "ld2-gather-pull", "ease-in-out")}
}

@keyframes ld2-gather-pull {
  0%,
  100% {
    transform: translate(0, 0);
  }
  30%,
  60% {
    transform: translate(
      calc(var(--ld-gather-x) * ${PULL}),
      calc(var(--ld-gather-y) * ${PULL})
    );
  }
}

@keyframes ld2-gather-turn {
  0%,
  30% {
    transform: rotate(0);
  }
  60%,
  100% {
    transform: rotate(90deg);
  }
}
`;

export const drawing = {
  name: "gather",
  css,
  artwork() {
    return (
      <span className="ld2-gather-drawing">
        <span className="ld2-gather-group">
          {BLOCKS.map(({ x, y }) => (
            <span
              className="ld2-gather-block"
              key={`${x}${y}`}
              style={cssVars({ "--ld-gather-x": x, "--ld-gather-y": y })}
            />
          ))}
        </span>
      </span>
    );
  },
} as const;

export function Gather(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
