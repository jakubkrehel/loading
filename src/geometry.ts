import type { SpinnerName } from "./motion";

export const ARC = { radius: 10, stroke: 2.5 } as const;
export const CASCADE = { radii: [10.5, 7, 3.5], stroke: 2 } as const;
export const DUAL_INNER_RADIUS = 5.5;
export const LOOP_PATH =
  "M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4s3.6-4 5.5-4a4 4 0 0 1 0 8c-1.9 0-3.5-1.3-5.5-4z";
export const BLOCKS = { side: 3, gap: 0.1, radius: 0.0625 } as const;
export const DOT = {
  diameter: 0.25,
  gap: 0.125,
  from: 0.28,
  to: -0.72,
} as const;
export const SQUARE = {
  side: 64,
  flipRadius: 0.06,
  morphRadius: 0.08,
} as const;
export const SPLIT = { radius: 4, offset: 5, scale: 0.65 } as const;
export const ORBIT = { inset: 8, stroke: 0.0625 } as const;
export const SLIDE = { dot: 34, gap: 20 } as const;
export const ATOM_ORBITS = 3;
export const CHEVRONS = [3.75, 9.25, 14.75] as const;
export const LOADING_BLOCK = "M0 0h1v1H0zM2 0h1v1H2zM0 2h1v1H0zM2 2h1v1H2z";

export const LOADING_SEGMENTS = [
  { x: 12, y: 6 },
  { x: 10, y: 10 },
  { x: 6, y: 12 },
  { x: 2, y: 10 },
  { x: 0, y: 6 },
  { x: 2, y: 2 },
  { x: 6, y: 0 },
  { x: 10, y: 2 },
] as const;

export const PIXEL_SIDE = 21;
export const LISSAJOUS = { side: 23, halfWidth: 11, halfHeight: 10 } as const;
export const VAULT = { ringCount: 3, spacing: 3 } as const;
export const GLYPH_PITCH = 4.25;
export const LOCKSTEP_PITCH = 5;

export function matrixGrid(cells: 5 | 7) {
  const pitch = cells === 5 ? 4 : 3;
  return { cells, pitch, side: cells * pitch - 1 };
}

export function squareGrid(count: number) {
  const tile = 8;
  const pitch = 15;
  return { pitch, side: (count - 1) * pitch + tile, tile };
}

const arcDiameter = ARC.radius * 2 + ARC.stroke;
const squareSide = (SQUARE.side * 24) / 100;
const spansOn24UnitGrid: Record<
  SpinnerName,
  [visibleSpan: number, opticalTarget: number]
> = {
  arc: [arcDiameter, 21],
  atom: [24, 20],
  beacon: [24, 19],
  blocks: [24, 18],
  bloom: [24, 20],
  "bouncing-dots": [24, 22],
  braid: [22.5, 22],
  cascade: [CASCADE.radii[0] * 2 + CASCADE.stroke, 22],
  chevrons: [19, 20],
  cipher: [24, 19],
  circuit: [24, 19],
  "circular-dots": [24, 20],
  clasp: [24, 19],
  classic: [22.6, 20],
  "classic-v2": [24, 20],
  clock: [24, 20],
  comet: [24, 20],
  compass: [24, 21],
  counterturn: [24, 20],
  crossing: [24, 20],
  diamond: [24, 20],
  drizzle: [24, 20],
  dual: [arcDiameter, 21],
  echo: [24, 20],
  eclipse: [24, 22],
  fill: [23, 19],
  flare: [24, 20],
  flip: [squareSide, 16],
  gather: [26, 18],
  gleam: [24, 19],
  glint: [24, 20],
  glyph: [24, 21],
  halo: [24, 20],
  halves: [21, 21],
  hexad: [22, 21],
  hourglass: [24, 19],
  jam: [20.7, 20],
  knot: [24, 19],
  leap: [24, 22],
  lenticular: [24, 21],
  "linear-dots": [24, 22],
  lissajous: [24, 21],
  loading: [24, 21],
  lockstep: [24, 21],
  loom: [24, 20],
  loop: [21.5, 22],
  meter: [24, 20],
  morph: [squareSide, 15],
  offset: [24, 21],
  orbit: [24 * (1 - (2 * ORBIT.inset) / 100), 21],
  phases: [20, 17],
  pinwheel: [24, 19],
  pivot: [24, 19],
  portal: [24, 21],
  pulse: [24, 22],
  quilt: [24, 20],
  radar: [24, 19],
  ribbon: [24, 20],
  ring: [arcDiameter, 20],
  ripple: [24, 22],
  scan: [20, 19],
  slalom: [24, 20],
  slide: [(24 * (2 * SLIDE.dot + SLIDE.gap)) / 100, 18],
  snake: [arcDiameter, 21],
  spiral: [24, 19],
  split: [2 * (SPLIT.offset + SPLIT.radius * SPLIT.scale), 22],
  stencil: [24, 21],
  steps: [22, 22],
  sweep: [24, 20],
  swirl: [21, 18],
  tide: [24, 19],
  trace: [24, 18],
  turn: [24, 19],
  umbra: [24, 20],
  vault: [24, 21],
  vortex: [24, 20],
  wave: [24, 18],
};

export function opticalScale(name: SpinnerName) {
  const [span, target] = spansOn24UnitGrid[name];
  return target / span;
}

export function motionOffsetY(name: SpinnerName) {
  switch (name) {
    case "bouncing-dots":
      return 0.055;
    case "leap":
      return 0.06;
    default:
      return 0;
  }
}
