import type { SpinnerName } from "./motion";

const spansOn24UnitGrid: Record<
  SpinnerName,
  [visibleSpan: number, opticalTarget: number]
> = {
  arc: [22.5, 21],
  atom: [24, 20],
  beacon: [24, 19],
  blocks: [24, 18],
  bloom: [24, 20],
  "bouncing-dots": [24, 22],
  braid: [22.5, 22],
  cascade: [23, 22],
  chevrons: [19, 20],
  cipher: [24, 19],
  "circular-dots": [24, 20],
  classic: [22.6, 20],
  "classic-v2": [24, 20],
  clock: [24, 20],
  comet: [24, 20],
  compass: [24, 21],
  dual: [22.5, 21],
  eclipse: [24, 22],
  fill: [23, 19],
  flip: [15.36, 16],
  gather: [26, 18],
  glyph: [24, 21],
  halves: [21, 21],
  hexad: [22, 21],
  hourglass: [24, 19],
  jam: [20.7, 20],
  knot: [24, 19],
  leap: [24, 22],
  lenticular: [24, 21],
  "linear-dots": [24, 22],
  lissajous: [24, 23],
  loading: [24, 21],
  lockstep: [24, 21],
  loop: [21.5, 22],
  morph: [15.36, 15],
  offset: [24, 21],
  orbit: [20.16, 21],
  phases: [20, 17],
  pinwheel: [24, 19],
  portal: [24, 23],
  pulse: [24, 22],
  radar: [24, 19],
  ring: [22.5, 20],
  ripple: [24, 22],
  scan: [20, 19],
  slide: [21.12, 18],
  snake: [22.5, 21],
  split: [15.2, 22],
  stencil: [24, 21],
  steps: [22, 22],
  swirl: [21, 18],
  tide: [24, 19],
  trace: [24, 18],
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
