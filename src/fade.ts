import {
  animation,
  beatDelay,
  CYCLES_PER_ITERATION,
  iteration,
  type SpinnerName,
  stagger,
} from "./motion";

const TEETH = Array.from({ length: CYCLES_PER_ITERATION - 1 }, (_, index) => {
  const boundary = `${((index + 1) * 100) / CYCLES_PER_ITERATION}%`;
  return `1 ${boundary}, 0 ${boundary}`;
});

const SAWTOOTH = `linear(0, ${TEETH.join(", ")}, 1)`;

export function fadeCss(
  name: SpinnerName,
  element: string,
  count: number,
  { dim, rest }: { dim: number; rest: number }
): string {
  return `
.ld2-${name}-${element} {
  ${animation(name, `ld2-${name}-fade`, "linear")}
  animation-delay: ${beatDelay(stagger(name, count))};
}

@supports (animation-timing-function: linear(0, 1)) and (not (font: -apple-system-body)) {
  .ld2-${name}-${element} {
    animation-duration: ${iteration(name)};
    animation-timing-function: ${SAWTOOTH};
  }
}

@keyframes ld2-${name}-fade {
  from {
    opacity: 1;
  }
  to {
    opacity: ${dim};
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-${name}-${element} {
    opacity: ${rest};
  }
}
`;
}
