import { cssVars, renderSpinner, step } from "./frame";
import { SLIDE } from "./geometry";
import { animation, stagger } from "./motion";
import type { SpinnerProps } from "./types";

const { dot: DOT, gap: GAP } = SLIDE;

const MARGIN = (100 - 2 * DOT - GAP) / 2;

const FAR = `${(((DOT + GAP) / DOT) * 100).toFixed(1)}%`;

const RESTS = [
  `translate(${FAR}, 0)`,
  "translate(0, 0)",
  `translate(0, ${FAR})`,
];

const css = `
.ld2-slide-drawing {
  position: relative;
}

.ld2-slide-dot {
  position: absolute;
  top: ${MARGIN}%;
  left: ${MARGIN}%;
  width: ${DOT}%;
  height: ${DOT}%;
  background: currentColor;
  border-radius: 50%;
  ${animation("slide", "ld2-slide-walk", "ease-in-out")}
  animation-delay: ${stagger("slide", RESTS.length)};
}

@keyframes ld2-slide-walk {
  0% {
    transform: translate(${FAR}, 0);
  }
  8.33%,
  25% {
    transform: translate(${FAR}, ${FAR});
  }
  33.33%,
  50% {
    transform: translate(0, ${FAR});
  }
  58.33%,
  75% {
    transform: translate(0, 0);
  }
  83.33%,
  100% {
    transform: translate(${FAR}, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-slide-dot {
    transform: var(--ld-slide-rest);
  }
}
`;

export const drawing = {
  name: "slide",
  css,
  artwork() {
    return (
      <span className="ld2-slide-drawing">
        {RESTS.map((rest, index) => (
          <span
            className="ld2-slide-dot"
            key={rest}
            style={cssVars({ ...step(index), "--ld-slide-rest": rest })}
          />
        ))}
      </span>
    );
  },
} as const;

export function Slide(props: SpinnerProps) {
  return renderSpinner(drawing, props);
}
