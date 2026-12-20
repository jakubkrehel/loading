import { squareGrid } from "./geometry";
import {
  animation,
  SIZE,
  type SpinnerName,
  STEP_VAR,
  stepDelay,
} from "./motion";

const opticalTileWidths: Partial<Record<SpinnerName, number>> = {
  diamond: 11,
  meter: 6,
};

export function squareGridCss(name: SpinnerName, count: number) {
  const { pitch, side, tile } = squareGrid(count);
  const spacing = `calc(${SIZE} * ${pitch} / ${side})`;
  const width = `calc(var(--ld-pitch) * ${opticalTileWidths[name] ?? tile} / ${pitch})`;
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
      round(nearest, max(2px, ${width}), var(--ld-grid-unit)),
      var(--ld-pitch) - var(--ld-grid-unit),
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
type SquareRows = readonly (readonly SquareBeat[])[];

interface Trail {
  clearBeforeRepeat?: boolean;
  dim: number;
  length: number;
}

export function squarePattern(
  name: SpinnerName,
  rows: SquareRows,
  { clearBeforeRepeat = false, dim, length }: Trail
) {
  if (rows.some((row) => row.length !== rows.length)) {
    throw new RangeError(`${name} needs a square grid`);
  }
  const phases = new Set(
    rows.flat().filter((beat) => typeof beat === "number")
  );
  const beats = phases.size;
  if (beats < 2) {
    throw new RangeError(`${name} needs at least two beats`);
  }
  for (let i = 0; i < beats; i++) {
    if (!phases.has(i)) {
      throw new RangeError(`${name} is missing beat ${i}`);
    }
  }

  if (!Number.isInteger(length) || length < 1 || length >= beats) {
    throw new RangeError(`${name} needs a trail of 1 to ${beats - 1} beats`);
  }

  const cycleBeats = clearBeforeRepeat ? beats + length : beats;
  const css = `${squareGridCss(name, rows.length)}
.ld2-${name}-cell {
  ${animation(name, `ld2-${name}-pulse`, `steps(${length})`)}
  animation-delay: ${stepDelay(name, cycleBeats)};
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
