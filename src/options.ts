export { type Cap, type CapProps, DEFAULT_CAP } from "./cap";
export { DEFAULT_EASING, type Easing, type EasingProps } from "./easing";

export type BlocksSweep = "columns" | "diagonal" | "rows";
export const DEFAULT_BLOCKS_SWEEP: BlocksSweep = "diagonal";

export type RippleDirection = "in" | "out";
export const DEFAULT_RIPPLE_DIRECTION: RippleDirection = "out";

export type StepsRows = "double" | "single";
export const DEFAULT_STEPS_ROWS: StepsRows = "single";

export type WaveOrigin = "bottom" | "center";
export const DEFAULT_WAVE_ORIGIN: WaveOrigin = "center";
