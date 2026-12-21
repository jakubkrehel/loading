import { artwork as arc } from "../dist/arc.js";
import { artwork as atom } from "../dist/atom.js";
import { artwork as blocks } from "../dist/blocks.js";
import { artwork as cascade } from "../dist/cascade.js";
import { artwork as clock } from "../dist/clock.js";
import { artwork as comet } from "../dist/comet.js";
import { artwork as dual } from "../dist/dual.js";
import { SPINNERS, type SpinnerName } from "../dist/index.js";
import { artwork as loop } from "../dist/loop.js";
import { artwork as orbit } from "../dist/orbit.js";
import { artwork as phases } from "../dist/phases.js";
import { artwork as radar } from "../dist/radar.js";
import { artwork as ring } from "../dist/ring.js";
import { artwork as ripple } from "../dist/ripple.js";
import { artwork as snake } from "../dist/snake.js";
import { artwork as trace } from "../dist/trace.js";
import { artwork as wave } from "../dist/wave.js";
import type { OptionsFor } from "../src/options.ts";
import {
  type Artwork,
  type Drawing,
  drawing,
  type Rendering,
} from "./drawings.ts";

type Renderers = Partial<Record<SpinnerName, Rendering>> & {
  [S in SpinnerName as keyof OptionsFor<S> extends never ? never : S]:
    | Artwork
    | { switchOn: keyof OptionsFor<S> };
};

const rendering: Renderers = {
  arc,
  atom,
  blocks,
  cascade,
  clock,
  comet,
  dual,
  leap: { key: "size" },
  loop,
  orbit,
  phases,
  radar,
  ring,
  ripple,
  snake,
  steps: { switchOn: "rows" },
  trace,
  wave,
};

export const drawings: Drawing[] = (Object.keys(SPINNERS) as SpinnerName[]).map(
  (slug) => drawing(slug, SPINNERS[slug], rendering[slug] ?? "static")
);
