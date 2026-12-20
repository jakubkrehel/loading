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

type SquareBeat = number | "fixed" | null;
type SquareRows = readonly (readonly SquareBeat[])[];
type SquareMotion = { dim: number; length: number } | { keyframes: string };

function squareMotion(name: SpinnerName, beats: number, motion: SquareMotion) {
  if ("keyframes" in motion) {
    return {
      delay: stagger(name, beats),
      keyframes: motion.keyframes,
      timing: "ease-in-out",
    };
  }

  const { dim, length } = motion;
  if (!Number.isInteger(length) || length < 1 || length >= beats) {
    throw new RangeError(`${name} needs a trail of 1 to ${beats - 1} beats`);
  }
  return {
    delay: squareStepDelay(name, beats),
    keyframes: `
  from { opacity: 1; }
  ${(length * 100) / beats}%, to { opacity: ${dim}; }
`,
    timing: `steps(${length})`,
  };
}

export function squarePattern(
  name: SpinnerName,
  rows: SquareRows,
  motion: SquareMotion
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

  const { delay, keyframes, timing } = squareMotion(name, beats, motion);
  const css = `${squareGridCss(name, rows.length)}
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
  return { css, name, rows };
}

export type SquarePattern = ReturnType<typeof squarePattern>;
