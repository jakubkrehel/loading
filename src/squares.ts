import { squareGrid } from "./geometry";
import { animation, SIZE, type SpinnerName, STEP_VAR, stagger } from "./motion";

export function squareGridCss(name: SpinnerName, count: number) {
  const { pitch, side, tile } = squareGrid(count);
  const spacing = `calc(${SIZE} * ${pitch} / ${side})`;
  const width = `calc(var(--ld-pitch) * ${tile} / ${pitch})`;
  const remaining = `calc(var(--ld-grid-size) - var(--ld-pitch) * ${count - 1})`;
  const tracks = `repeat(${count}, var(--ld-tile))`;
  return `
.ld2-${name}-drawing {
  --ld-pitch: ${spacing};
  --ld-tile: ${width};
  display: grid;
  direction: ltr;
  grid-template: ${tracks} / ${tracks};
  place-content: center;
  gap: calc(var(--ld-pitch) - var(--ld-tile));
}
@supports (width: round(nearest, 1px, 1px)) {
  .ld2-${name} {
    --ld-grid-size: ${SIZE};
  }
  .ld2-${name}-drawing {
    --ld-grid-unit: min(1px, calc(${SIZE} / ${count * 2 - 1}));
    --ld-pitch: round(nearest, ${spacing}, var(--ld-grid-unit));
    --ld-tile: min(
      round(nearest, ${width}, var(--ld-grid-unit)),
      round(down, ${remaining}, var(--ld-grid-unit))
    );
  }
}
.ld2-${name}-drawing > * {
  background: currentColor;
  forced-color-adjust: preserve-parent-color;
}
`;
}

const STEP_BOUNDARY_EPSILON = "0.01ms";

export function squareStepDelay(name: SpinnerName, beats: number) {
  return `calc(${stagger(name, beats)} - ${STEP_BOUNDARY_EPSILON})`;
}

export function squareTrailCss(
  name: SpinnerName,
  beats: number,
  { dim, length }: { dim: number; length: number }
) {
  return squareCss(
    name,
    beats,
    `
  from { opacity: 1; }
  ${(length * 100) / beats}%, to { opacity: ${dim}; }
`,
    length
  );
}

export function squareCss(
  name: SpinnerName,
  beats: number,
  keyframes: string,
  steps?: number
) {
  const timing = steps ? `steps(${steps})` : "ease-in-out";
  const delay = steps ? squareStepDelay(name, beats) : stagger(name, beats);
  return `
.ld2-${name}-cell {
  ${animation(name, `ld2-${name}-pulse`, timing)}
  animation-delay: ${delay};
}

@keyframes ld2-${name}-pulse {
${keyframes}
}

@media (prefers-reduced-motion: reduce) {
  .ld2-${name}-cell {
    opacity: calc(1 - 0.7 * var(${STEP_VAR}) / ${beats - 1});
  }
}
`;
}
