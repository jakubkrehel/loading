import type { SpinnerName } from "./motion";

const capDefault = "round";
const easingDefault = "linear";
const sweepDefault = "diagonal";
const directionDefault = "out";
const rowsDefault = "single";
const originDefault = "center";

const cap = { prop: "cap", values: [capDefault, "flat"] } as const;
const direction = {
  prop: "direction",
  values: [directionDefault, "in"],
} as const;
const easing = {
  prop: "easing",
  values: [easingDefault, "ease-in-out", "stacked"],
} as const;
const origin = {
  prop: "origin",
  values: [originDefault, "bottom"],
} as const;
const rows = { prop: "rows", values: [rowsDefault, "double"] } as const;
const sweep = {
  prop: "sweep",
  values: [sweepDefault, "rows", "columns"],
} as const;

const options = {
  arc: [easing, cap],
  atom: [easing],
  blocks: [sweep],
  cascade: [cap],
  clock: [easing],
  comet: [easing],
  dual: [easing, cap],
  loop: [easing, cap],
  orbit: [easing],
  radar: [easing],
  ring: [easing, cap],
  ripple: [direction],
  snake: [easing, cap],
  steps: [rows],
  trace: [easing, cap],
  wave: [origin],
} as const satisfies Partial<
  Record<
    SpinnerName,
    readonly { prop: string; values: readonly [string, ...string[]] }[]
  >
>;

type Options = typeof options;
export type SpinnerOption = Options[keyof Options][number];

export const SPINNER_OPTIONS: Options &
  Partial<Record<Exclude<SpinnerName, keyof Options>, never>> = options;

export type SpinnerOptions = {
  [O in SpinnerOption as O["prop"]]?: O["values"][number];
};

export type OptionsFor<S extends SpinnerName> = Pick<
  SpinnerOptions,
  S extends keyof Options ? Options[S][number]["prop"] : never
>;

export type Cap = (typeof cap.values)[number];
export type Easing = (typeof easing.values)[number];
export type BlocksSweep = (typeof sweep.values)[number];
export type RippleDirection = (typeof direction.values)[number];
export type StepsRows = (typeof rows.values)[number];
export type WaveOrigin = (typeof origin.values)[number];

export interface CapProps {
  cap?: Cap;
}

export interface EasingProps {
  easing?: Easing;
}

export const DEFAULT_CAP: Cap = capDefault;
export const DEFAULT_EASING: Easing = easingDefault;
export const DEFAULT_BLOCKS_SWEEP: BlocksSweep = sweepDefault;
export const DEFAULT_RIPPLE_DIRECTION: RippleDirection = directionDefault;
export const DEFAULT_STEPS_ROWS: StepsRows = rowsDefault;
export const DEFAULT_WAVE_ORIGIN: WaveOrigin = originDefault;
