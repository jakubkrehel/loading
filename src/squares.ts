import { squareGrid } from "./geometry";
import { animation, SIZE, type SpinnerName, STEP_VAR, stagger } from "./motion";

export const CLOCKWISE_CORNERS = [
  [0, null, 1],
  [null, null, null],
  [3, null, 2],
];

export function squareGridCss(name: SpinnerName, count: number) {
  const { pitch, side, tile } = squareGrid(count);
  const spacing = `calc(${SIZE} * ${pitch} / ${side})`;
  const width = `calc(var(--ld-pitch) * ${tile} / ${pitch})`;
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
  .ld2-${name}-drawing {
    --ld-pitch: round(nearest, ${spacing}, 1px);
    --ld-tile: round(nearest, ${width}, 1px);
  }
}
.ld2-${name}-drawing > * {
  background: currentColor;
}
`;
}

export function squareCss(
  name: SpinnerName,
  beats: number,
  keyframes: string,
  timing = "ease-in-out"
) {
  return `
.ld2-${name}-cell {
  ${animation(name, `ld2-${name}-pulse`, timing)}
  animation-delay: ${stagger(name, beats)};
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
