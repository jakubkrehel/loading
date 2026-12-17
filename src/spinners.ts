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
import { CircularDots } from "./circular-dots";
import { Classic } from "./classic";
import { ClassicV2 } from "./classic-v2";
import { Clock } from "./clock";
import { Comet } from "./comet";
import { Compass } from "./compass";
import { Dual } from "./dual";
import { Eclipse } from "./eclipse";
import { Fill } from "./fill";
import { Flip } from "./flip";
import { Gather } from "./gather";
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
import { Loop } from "./loop";
import { Morph } from "./morph";
import type { SpinnerName } from "./motion";
import { Offset } from "./offset";
import { Orbit } from "./orbit";
import { Phases } from "./phases";
import { Pinwheel } from "./pinwheel";
import { Portal } from "./portal";
import { Pulse } from "./pulse";
import { Radar } from "./radar";
import { Ring } from "./ring";
import { Ripple } from "./ripple";
import { Scan } from "./scan";
import { Slide } from "./slide";
import { Snake } from "./snake";
import { Split } from "./split";
import { Stencil } from "./stencil";
import { Steps } from "./steps";
import { Swirl } from "./swirl";
import { Tide } from "./tide";
import { Trace } from "./trace";
import type { SpinnerProps } from "./types";
import { Umbra } from "./umbra";
import { Vault } from "./vault";
import { Vortex } from "./vortex";
import { Wave } from "./wave";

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
  "circular-dots": CircularDots,
  classic: Classic,
  "classic-v2": ClassicV2,
  clock: Clock,
  comet: Comet,
  compass: Compass,
  dual: Dual,
  eclipse: Eclipse,
  fill: Fill,
  flip: Flip,
  gather: Gather,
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
  loop: Loop,
  morph: Morph,
  offset: Offset,
  orbit: Orbit,
  phases: Phases,
  pinwheel: Pinwheel,
  portal: Portal,
  pulse: Pulse,
  radar: Radar,
  ring: Ring,
  ripple: Ripple,
  scan: Scan,
  slide: Slide,
  snake: Snake,
  split: Split,
  stencil: Stencil,
  steps: Steps,
  swirl: Swirl,
  tide: Tide,
  trace: Trace,
  umbra: Umbra,
  vault: Vault,
  vortex: Vortex,
  wave: Wave,
} satisfies Record<SpinnerName, ComponentType<SpinnerProps>>;
