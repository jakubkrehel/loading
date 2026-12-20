import type { ComponentType } from "react";
import { Arc } from "./arc";
import { Atom } from "./atom";
import { Beacon } from "./beacon";
import { Blocks } from "./blocks";
import { Bloom } from "./bloom";
import { BouncingDots } from "./bouncing-dots";
import { Braid } from "./braid";
import { Cascade } from "./cascade";
import { Chevrons } from "./chevrons";
import { Cipher } from "./cipher";
import { Circuit } from "./circuit";
import { CircularDots } from "./circular-dots";
import { Clasp } from "./clasp";
import { Classic } from "./classic";
import { ClassicV2 } from "./classic-v2";
import { Clock } from "./clock";
import { Comet } from "./comet";
import { Compass } from "./compass";
import { Counterturn } from "./counterturn";
import { Diamond } from "./diamond";
import { Drizzle } from "./drizzle";
import { Dual } from "./dual";
import { Echo } from "./echo";
import { Eclipse } from "./eclipse";
import { Fill } from "./fill";
import { Flare } from "./flare";
import { Flip } from "./flip";
import { Fold } from "./fold";
import { Gather } from "./gather";
import { Glint } from "./glint";
import { Glyph } from "./glyph";
import { Halves } from "./halves";
import { Hexad } from "./hexad";
import { Hourglass } from "./hourglass";
import { Jam } from "./jam";
import { Knot } from "./knot";
import { Leap } from "./leap";
import { Lenticular } from "./lenticular";
import { LinearDots } from "./linear-dots";
import { Lissajous } from "./lissajous";
import { Loading } from "./loading";
import { Lockstep } from "./lockstep";
import { Loom } from "./loom";
import { Loop } from "./loop";
import { Meter } from "./meter";
import { Morph } from "./morph";
import type { SpinnerName } from "./motion";
import { Offset } from "./offset";
import { Orbit } from "./orbit";
import { Phases } from "./phases";
import { Pinwheel } from "./pinwheel";
import { Pivot } from "./pivot";
import { Portal } from "./portal";
import { Pulse } from "./pulse";
import { Quilt } from "./quilt";
import { Radar } from "./radar";
import { Ribbon } from "./ribbon";
import { Ring } from "./ring";
import { Ripple } from "./ripple";
import { Scan } from "./scan";
import { Shutter } from "./shutter";
import { Slalom } from "./slalom";
import { Slide } from "./slide";
import { Snake } from "./snake";
import { Spiral } from "./spiral";
import { Split } from "./split";
import { Stack } from "./stack";
import { Stencil } from "./stencil";
import { Steps } from "./steps";
import { Swirl } from "./swirl";
import { Tide } from "./tide";
import { Trace } from "./trace";
import { Turn } from "./turn";
import type { SpinnerProps } from "./types";
import { Umbra } from "./umbra";
import { Vault } from "./vault";
import { Vortex } from "./vortex";
import { Wave } from "./wave";
import { Zipper } from "./zipper";

export const SPINNERS = {
  arc: Arc,
  atom: Atom,
  beacon: Beacon,
  blocks: Blocks,
  bloom: Bloom,
  "bouncing-dots": BouncingDots,
  braid: Braid,
  cascade: Cascade,
  chevrons: Chevrons,
  cipher: Cipher,
  circuit: Circuit,
  "circular-dots": CircularDots,
  clasp: Clasp,
  classic: Classic,
  "classic-v2": ClassicV2,
  clock: Clock,
  comet: Comet,
  compass: Compass,
  counterturn: Counterturn,
  diamond: Diamond,
  drizzle: Drizzle,
  dual: Dual,
  echo: Echo,
  eclipse: Eclipse,
  fill: Fill,
  flare: Flare,
  flip: Flip,
  fold: Fold,
  gather: Gather,
  glint: Glint,
  glyph: Glyph,
  halves: Halves,
  hexad: Hexad,
  hourglass: Hourglass,
  jam: Jam,
  knot: Knot,
  leap: Leap,
  lenticular: Lenticular,
  "linear-dots": LinearDots,
  lissajous: Lissajous,
  loading: Loading,
  lockstep: Lockstep,
  loom: Loom,
  loop: Loop,
  meter: Meter,
  morph: Morph,
  offset: Offset,
  orbit: Orbit,
  phases: Phases,
  pinwheel: Pinwheel,
  pivot: Pivot,
  portal: Portal,
  pulse: Pulse,
  quilt: Quilt,
  radar: Radar,
  ribbon: Ribbon,
  ring: Ring,
  ripple: Ripple,
  scan: Scan,
  shutter: Shutter,
  slalom: Slalom,
  slide: Slide,
  snake: Snake,
  spiral: Spiral,
  split: Split,
  stack: Stack,
  stencil: Stencil,
  steps: Steps,
  swirl: Swirl,
  tide: Tide,
  trace: Trace,
  turn: Turn,
  umbra: Umbra,
  vault: Vault,
  vortex: Vortex,
  wave: Wave,
  zipper: Zipper,
} satisfies Record<SpinnerName, ComponentType<SpinnerProps>>;
