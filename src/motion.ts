export const DURATION_VAR = "--ld-duration";

export const PLAY_STATE_VAR = "--ld-play-state";

export const SIZE_VAR = "--ld-size";

export const STEP_VAR = "--ld-step";

export const DEFAULT_SIZE = 20;

export const SIZE = `var(${SIZE_VAR}, ${DEFAULT_SIZE}px)`;

export const SPINNER_MOTION = {
  arc: 800,
  atom: 1000,
  beacon: 1500,
  blocks: 1300,
  bloom: 2300,
  "bouncing-dots": 500,
  braid: 1800,
  cascade: 1500,
  chevrons: 1000,
  cipher: 3000,
  circuit: 1200,
  "circular-dots": 800,
  classic: 1200,
  "classic-v2": 800,
  clock: 1200,
  comet: 700,
  compass: 500,
  counterturn: 2000,
  diamond: 1000,
  drizzle: 1500,
  dual: 1000,
  echo: 1500,
  eclipse: 1200,
  fill: 1600,
  flare: 2000,
  flip: 1200,
  gather: 1600,
  glyph: 3200,
  halves: 3200,
  hexad: 2400,
  hourglass: 3200,
  jam: 4000,
  knot: 2700,
  leap: 1800,
  lenticular: 2600,
  "linear-dots": 900,
  lissajous: 2950,
  loading: 1000,
  lockstep: 2600,
  loom: 1200,
  loop: 1600,
  meter: 2000,
  morph: 1200,
  offset: 2400,
  orbit: 750,
  phases: 3000,
  pinwheel: 2400,
  portal: 2300,
  pulse: 1200,
  radar: 1500,
  ribbon: 1500,
  ring: 800,
  ripple: 1200,
  scan: 1800,
  slalom: 2400,
  slide: 2400,
  snake: 1400,
  split: 1400,
  stencil: 2150,
  steps: 1600,
  sweep: 1500,
  swirl: 1200,
  tide: 1750,
  trace: 1200,
  umbra: 2900,
  vault: 2450,
  vortex: 2600,
  wave: 900,
} as const satisfies Record<string, number>;

export type SpinnerName = keyof typeof SPINNER_MOTION;

export function duration(name: SpinnerName): string {
  return `var(${DURATION_VAR}, ${SPINNER_MOTION[name]}ms)`;
}

export const CYCLES_PER_ITERATION = 100;

export function iteration(name: SpinnerName): string {
  return `calc(${duration(name)} * ${CYCLES_PER_ITERATION})`;
}

export function stagger(name: SpinnerName, count: number): string {
  return `calc(${duration(name)} * (var(${STEP_VAR}) - ${count}) / ${count})`;
}

const BEAT_ROUNDING_TOLERANCE = "0.01ms";

export function beatDelay(delay = "0ms") {
  return `calc(${delay} - ${BEAT_ROUNDING_TOLERANCE})`;
}

export const PLAY_STATE = `var(${PLAY_STATE_VAR}, running)`;

export function animation(
  name: SpinnerName,
  keyframes: string | string[],
  timing: string
): string {
  const framesList = Array.isArray(keyframes) ? keyframes : [keyframes];
  const runs = framesList.map(
    (frames) => `${frames} ${duration(name)} ${timing} infinite`
  );
  return `animation: ${runs.join(", ")};
  animation-play-state: ${PLAY_STATE};`;
}
