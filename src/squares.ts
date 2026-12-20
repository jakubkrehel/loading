import { squareGrid } from "./geometry";
import {
  animation,
  beatDelay,
  SIZE,
  type SpinnerName,
  STEP_VAR,
  stagger,
} from "./motion";

export function squareGridCss(
  name: SpinnerName,
  count: number,
  tileWidth?: number
) {
  const { pitch, side, tile } = squareGrid(count);
  const spacing = `calc(${SIZE} * ${pitch} / ${side})`;
  const width = `calc(var(--ld-pitch) * ${tileWidth ?? tile} / ${pitch})`;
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

type SquareBeat = number | "fixed" | null;

export interface SquareArtwork {
  beats: number;
  clearBeforeRepeat?: boolean;
  dim: number;
  length: number;
  rows: readonly (readonly SquareBeat[])[];
  tile?: number;
}

export function squarePattern(
  name: SpinnerName,
  { beats, clearBeforeRepeat, dim, length, rows, tile }: SquareArtwork
) {
  const cycleBeats = clearBeforeRepeat ? beats + length : beats;
  const css = `${squareGridCss(name, rows.length, tile)}
.ld2-${name}-cell {
  ${animation(name, `ld2-${name}-pulse`, `steps(${length})`)}
  animation-delay: ${beatDelay(stagger(name, cycleBeats))};
}

@keyframes ld2-${name}-pulse {
  from { opacity: 1; }
  ${(length * 100) / cycleBeats}%, to { opacity: ${dim}; }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-${name}-cell {
    opacity: calc(1 - 0.7 * var(${STEP_VAR}) / ${beats - 1});
  }
}
`;
  return { css, name, rows };
}

export type SquarePattern = ReturnType<typeof squarePattern>;
