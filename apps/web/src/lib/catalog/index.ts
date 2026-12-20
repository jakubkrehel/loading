import {
  type CapProps,
  DEFAULT_BLOCKS_SWEEP,
  DEFAULT_CAP,
  DEFAULT_EASING,
  DEFAULT_RIPPLE_DIRECTION,
  DEFAULT_STEPS_ROWS,
  DEFAULT_WAVE_ORIGIN,
  type EasingProps,
  type SpinnerName,
} from "loading-dev";
import { entry, type OptionOf, type SpinnerItem } from "./entry";

export { markdownHref, type SpinnerItem, type SpinnerOptions } from "./entry";

export interface SpinnerParams {
  slug: string;
}

const EASING_OPTION: OptionOf<EasingProps> = {
  defaultValue: DEFAULT_EASING,
  label: "Easing",
  prop: "easing",
  values: [
    { label: "Linear", value: "linear" },
    { label: "Eased", value: "ease-in-out" },
    { label: "Stacked", value: "stacked" },
  ],
};

const CAP_OPTION: OptionOf<CapProps> = {
  defaultValue: DEFAULT_CAP,
  label: "Cap",
  prop: "cap",
  values: [
    { label: "Round", value: "round" },
    { label: "Flat", value: "flat" },
  ],
};

const RINGS = [
  entry({
    description: "A single open stroke rotating in a circle.",
    name: "Arc",
    options: [EASING_OPTION, CAP_OPTION],
    slug: "arc",
    speed: { max: 2000, min: 200 },
  }),
  entry({
    description: "Three rings tumbling inside a circle.",
    name: "Atom",
    options: [EASING_OPTION],
    slug: "atom",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description:
      "Three nested arcs fanning into a spiral and snapping back in line.",
    name: "Cascade",
    options: [CAP_OPTION],
    slug: "cascade",
    speed: { max: 3000, min: 400 },
  }),
  entry({
    description: "A full ring fading into its tail.",
    name: "Comet",
    options: [EASING_OPTION],
    slug: "comet",
    speed: { max: 2000, min: 200 },
  }),
  entry({
    description: "Two arcs turning in opposite directions.",
    name: "Dual",
    options: [EASING_OPTION, CAP_OPTION],
    slug: "dual",
    speed: { max: 2000, min: 250 },
  }),
  entry({
    description: "A fading half-arc rotating around a dot.",
    name: "Orbit",
    options: [EASING_OPTION],
    slug: "orbit",
    speed: { max: 2000, min: 200 },
  }),
  entry({
    description: "An arc rotating in a faint circle.",
    name: "Ring",
    options: [EASING_OPTION, CAP_OPTION],
    slug: "ring",
    speed: { max: 2000, min: 200 },
  }),
  entry({
    description: "Three rings spreading out from the center.",
    name: "Ripple",
    options: [
      {
        defaultValue: DEFAULT_RIPPLE_DIRECTION,
        label: "Direction",
        prop: "direction",
        values: [
          { label: "Out", value: "out" },
          { label: "In", value: "in" },
        ],
      },
    ],
    slug: "ripple",
    speed: { max: 2400, min: 400 },
  }),
  entry({
    description: "An arc stretching and shrinking as it circles.",
    name: "Snake",
    options: [EASING_OPTION, CAP_OPTION],
    slug: "snake",
    speed: { max: 2800, min: 400 },
  }),
];

const DOTS = [
  entry({
    description: "Three staggered dots bouncing up and down.",
    name: "Bouncing dots",
    slug: "bouncing-dots",
    speed: { max: 1200, min: 150 },
  }),
  entry({
    description: "Three dots weaving along a figure-eight.",
    name: "Braid",
    slug: "braid",
    speed: { max: 3600, min: 600 },
  }),
  entry({
    description: "Eight dots in a ring, the brightest hopping around.",
    name: "Circular dots",
    slug: "circular-dots",
    speed: { max: 2000, min: 200 },
  }),
  entry({
    description: "Two dots trading places, one passing behind the other.",
    name: "Eclipse",
    slug: "eclipse",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description:
      "Six dots folding from a hexagon into a triangle, one way up and then the other.",
    name: "Hexad",
    slug: "hexad",
    speed: { max: 4800, min: 800 },
  }),
  entry({
    description:
      "Six dots circling a ring, bunching into a jam that drifts backward.",
    name: "Jam",
    slug: "jam",
    speed: { max: 8000, min: 1500 },
  }),
  entry({
    description: "Three dots in a row, the last one leaping to the front.",
    name: "Leap",
    slug: "leap",
    speed: { max: 3600, min: 500 },
  }),
  entry({
    description: "Three dots lighting up in turn from left to right.",
    name: "Linear dots",
    slug: "linear-dots",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description: "Three dots sliding into the empty corner of a square.",
    name: "Slide",
    slug: "slide",
    speed: { max: 4800, min: 600 },
  }),
  entry({
    description: "A dot splitting in two and merging back.",
    name: "Split",
    slug: "split",
    speed: { max: 2800, min: 500 },
  }),
];

const GRIDS = [
  entry({
    description: "A beam sweeping clockwise across a five-by-five grid.",
    isNew: true,
    name: "Beacon",
    slug: "beacon",
    speed: { max: 3000, min: 400 },
  }),
  entry({
    description: "Four petals turning around a hollow center.",
    isNew: true,
    name: "Bloom",
    slug: "bloom",
    speed: { max: 4600, min: 600 },
  }),
  entry({
    description: "Two mirrored trails crossing at the center of a grid.",
    isNew: true,
    name: "Knot",
    slug: "knot",
    speed: { max: 5400, min: 700 },
  }),
  entry({
    description:
      "Four groups of three blocks stepping around their corners in sync.",
    isNew: true,
    name: "Lockstep",
    slug: "lockstep",
    speed: { max: 5200, min: 600 },
  }),
  entry({
    description: "Two curved blades spinning around a fixed center pixel.",
    isNew: true,
    name: "Pinwheel",
    slug: "pinwheel",
    speed: { max: 4800, min: 600 },
  }),
  entry({
    description: "A diamond-shaped wave spreading from the center of a grid.",
    isNew: true,
    name: "Tide",
    slug: "tide",
    speed: { max: 3500, min: 400 },
  }),
];

const SQUARE_GRIDS = [
  entry({
    description:
      "A bright square circling an empty center with a fading trail.",
    isNew: true,
    name: "Circuit",
    slug: "circuit",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description: "Two trails splitting at the top and meeting at the bottom.",
    isNew: true,
    name: "Clasp",
    slug: "clasp",
    speed: { max: 2800, min: 400 },
  }),
  entry({
    description: "An inner and outer trail circling in opposite directions.",
    isNew: true,
    name: "Counterturn",
    slug: "counterturn",
    speed: { max: 4000, min: 500 },
  }),
  entry({
    description: "Two highlights chasing each other around a diamond.",
    isNew: true,
    name: "Diamond",
    slug: "diamond",
    speed: { max: 2000, min: 200 },
  }),
  entry({
    description: "Staggered trails falling down five columns.",
    isNew: true,
    name: "Drizzle",
    slug: "drizzle",
    speed: { max: 3000, min: 400 },
  }),
  entry({
    description: "A light spreading from the center through two square rings.",
    isNew: true,
    name: "Echo",
    slug: "echo",
    speed: { max: 3000, min: 400 },
  }),
  entry({
    description: "Four rays spreading into a plus sign, then an X.",
    isNew: true,
    name: "Flare",
    slug: "flare",
    speed: { max: 4000, min: 500 },
  }),
  entry({
    description:
      "Two opposite corners folding in as the other two spread apart.",
    isNew: true,
    name: "Fold",
    slug: "fold",
    speed: { max: 4000, min: 500 },
  }),
  entry({
    description: "Scattered squares flaring up in turn.",
    isNew: true,
    name: "Glint",
    slug: "glint",
    speed: { max: 4800, min: 600 },
  }),
  entry({
    description: "Alternating rows of light passing in opposite directions.",
    isNew: true,
    name: "Loom",
    slug: "loom",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description:
      "Five columns of squares rising and falling to different heights.",
    isNew: true,
    name: "Meter",
    slug: "meter",
    speed: { max: 4000, min: 500 },
  }),
  entry({
    description: "A line of three squares turning around a fixed center.",
    isNew: true,
    name: "Pivot",
    slug: "pivot",
    speed: { max: 2800, min: 400 },
  }),
  entry({
    description:
      "A checkerboard switching from one set of squares to the other.",
    isNew: true,
    name: "Quilt",
    slug: "quilt",
    speed: { max: 3000, min: 400 },
  }),
  entry({
    description: "A chevron of light sweeping across five columns.",
    isNew: true,
    name: "Ribbon",
    slug: "ribbon",
    speed: { max: 3000, min: 400 },
  }),
  entry({
    description: "Four rows of squares sliding apart and back together.",
    isNew: true,
    name: "Shutter",
    slug: "shutter",
    speed: { max: 4000, min: 500 },
  }),
  entry({
    description: "A short trail weaving back and forth through four rows.",
    isNew: true,
    name: "Slalom",
    slug: "slalom",
    speed: { max: 4800, min: 600 },
  }),
  entry({
    description:
      "Nine squares lighting up in a spiral, then going dark in the same order.",
    isNew: true,
    name: "Spiral",
    slug: "spiral",
    speed: { max: 4800, min: 600 },
  }),
  entry({
    description: "Three rows of squares stacking up from the bottom.",
    isNew: true,
    name: "Stack",
    slug: "stack",
    speed: { max: 3000, min: 400 },
  }),
  entry({
    description:
      "Four squares stepping from the corners to the midpoints and back.",
    isNew: true,
    name: "Turn",
    slug: "turn",
    speed: { max: 3200, min: 400 },
  }),
  entry({
    description:
      "Interlocking rows lighting up from each side toward the center.",
    isNew: true,
    name: "Zipper",
    slug: "zipper",
    speed: { max: 3200, min: 400 },
  }),
];

const PIXELS = [
  entry({
    description:
      "Four pixel symbols switching in place on a five-by-five grid.",
    isNew: true,
    name: "Cipher",
    slug: "cipher",
    speed: { max: 6000, min: 800 },
  }),
  entry({
    description: "A cross, diamond, X and square taking turns on a grid.",
    isNew: true,
    name: "Glyph",
    slug: "glyph",
    speed: { max: 6400, min: 800 },
  }),
  entry({
    description:
      "Pixels draining through a narrow waist, then reversing direction.",
    isNew: true,
    name: "Hourglass",
    slug: "hourglass",
    speed: { max: 6400, min: 800 },
  }),
  entry({
    description: "Parallel bands bending as they turn inside a disc.",
    isNew: true,
    name: "Lenticular",
    slug: "lenticular",
    speed: { max: 5200, min: 600 },
  }),
  entry({
    description: "Two highlights tracing the loops of a figure eight.",
    isNew: true,
    name: "Lissajous",
    slug: "lissajous",
    speed: { max: 5900, min: 700 },
  }),
  entry({
    description: "The loading.dev mark, its brightest block circling the ring.",
    name: "Loading",
    slug: "loading",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description: "A dithered gradient turning inside a diamond.",
    isNew: true,
    name: "Offset",
    slug: "offset",
    speed: { max: 4800, min: 600 },
  }),
  entry({
    description: "A highlight circling through concentric pixel rings.",
    isNew: true,
    name: "Portal",
    slug: "portal",
    speed: { max: 4600, min: 600 },
  }),
  entry({
    description: "Nested outlines shifting between squares and diamonds.",
    isNew: true,
    name: "Stencil",
    slug: "stencil",
    speed: { max: 4300, min: 500 },
  }),
  entry({
    description: "A dithered shadow passing over a disc.",
    isNew: true,
    name: "Umbra",
    slug: "umbra",
    speed: { max: 5800, min: 700 },
  }),
  entry({
    description: "Nested hexagons lighting up from the center out.",
    isNew: true,
    name: "Vault",
    slug: "vault",
    speed: { max: 4900, min: 600 },
  }),
  entry({
    description: "Two spiral arms turning through a field of scattered pixels.",
    isNew: true,
    name: "Vortex",
    slug: "vortex",
    speed: { max: 5200, min: 600 },
  }),
];

const RADIAL = [
  entry({
    description: "Twelve fading bars arranged in a radial pattern.",
    name: "Classic",
    slug: "classic",
    speed: { max: 2400, min: 400 },
  }),
  entry({
    description: "Two lit ticks stepping around a ring of eight.",
    name: "Classic v2",
    slug: "classic-v2",
    speed: { max: 2000, min: 400 },
  }),
  entry({
    description: "A clock hand sweeping around a faint face.",
    name: "Clock",
    options: [EASING_OPTION],
    slug: "clock",
    speed: { max: 3000, min: 300 },
  }),
  entry({
    description: "Four ticks turning a quarter turn at a time.",
    name: "Compass",
    slug: "compass",
    speed: { max: 1500, min: 200 },
  }),
  entry({
    description: "A ring rippling outward from a dot.",
    name: "Pulse",
    slug: "pulse",
    speed: { max: 2400, min: 400 },
  }),
  entry({
    description: "A fading beam sweeping around a faint dish.",
    name: "Radar",
    options: [EASING_OPTION],
    slug: "radar",
    speed: { max: 3000, min: 300 },
  }),
];

const SHAPES = [
  entry({
    description: "Nine blocks shrinking and growing in a sweep across a grid.",
    name: "Blocks",
    options: [
      {
        defaultValue: DEFAULT_BLOCKS_SWEEP,
        label: "Sweep",
        prop: "sweep",
        values: [
          { label: "Diagonal", value: "diagonal" },
          { label: "Rows", value: "rows" },
          { label: "Columns", value: "columns" },
        ],
      },
    ],
    slug: "blocks",
    speed: { max: 2600, min: 400 },
  }),
  entry({
    description: "Three chevrons lighting up in turn, pointing forward.",
    name: "Chevrons",
    slug: "chevrons",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description: "A circle filling clockwise like a pie, then emptying.",
    name: "Fill",
    slug: "fill",
    speed: { max: 3200, min: 400 },
  }),
  entry({
    description: "A square flipping over on one axis, then the other.",
    name: "Flip",
    slug: "flip",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description: "Four blocks pulling together, turning, and pushing apart.",
    name: "Gather",
    slug: "gather",
    speed: { max: 3200, min: 400 },
  }),
  entry({
    description:
      "A disc splitting along its diameter, the halves sliding apart and closing as it turns.",
    name: "Halves",
    slug: "halves",
    speed: { max: 6400, min: 1200 },
  }),
  entry({
    description: "A dash running along a figure-eight.",
    name: "Loop",
    options: [EASING_OPTION, CAP_OPTION],
    slug: "loop",
    speed: { max: 3200, min: 400 },
  }),
  entry({
    description: "A square rounding into a circle and back as it turns.",
    name: "Morph",
    slug: "morph",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description: "A moon moving through its phases.",
    name: "Phases",
    slug: "phases",
    speed: { max: 6000, min: 800 },
  }),
  entry({
    description: "A line sweeping down a page and back up.",
    name: "Scan",
    slug: "scan",
    speed: { max: 3600, min: 600 },
  }),
  entry({
    description: "Four segments lighting up in turn, then clearing in turn.",
    name: "Steps",
    options: [
      {
        defaultValue: DEFAULT_STEPS_ROWS,
        label: "Rows",
        prop: "rows",
        values: [
          { label: "Single", value: "single" },
          { label: "Double", value: "double" },
        ],
      },
    ],
    slug: "steps",
    speed: { max: 3200, min: 500 },
  }),
  entry({
    description: "A bright cell chasing its trail around a square.",
    name: "Swirl",
    slug: "swirl",
    speed: { max: 2400, min: 400 },
  }),
  entry({
    description: "A dash tracing the outline of a rounded square.",
    name: "Trace",
    options: [EASING_OPTION, CAP_OPTION],
    slug: "trace",
    speed: { max: 2400, min: 300 },
  }),
  entry({
    description: "Five bars rising and falling in a wave.",
    name: "Wave",
    options: [
      {
        defaultValue: DEFAULT_WAVE_ORIGIN,
        label: "Origin",
        prop: "origin",
        values: [
          { label: "Center", value: "center" },
          { label: "Bottom", value: "bottom" },
        ],
      },
    ],
    slug: "wave",
    speed: { max: 2000, min: 300 },
  }),
];

export const SPINNER_GROUPS = [
  { items: RINGS, label: "Rings & Arcs" },
  { items: DOTS, label: "Dots" },
  { items: GRIDS, label: "Grids" },
  { items: SQUARE_GRIDS, label: "Square grids" },
  { items: PIXELS, label: "Pixels" },
  { items: RADIAL, label: "Radial" },
  { items: SHAPES, label: "Shapes" },
];

type Placed = (typeof SPINNER_GROUPS)[number]["items"][number]["slug"];

({}) satisfies Record<Exclude<SpinnerName, Placed>, never>;

export const SPINNER_ITEMS = SPINNER_GROUPS.flatMap<SpinnerItem>(
  ({ items }) => items
);

export function spinnerParams(): SpinnerParams[] {
  return SPINNER_ITEMS.map(({ slug }) => ({ slug }));
}

export function getSpinner(slug: string): SpinnerItem | undefined {
  return SPINNER_ITEMS.find((item) => item.slug === slug);
}

export function getAdjacentSpinners(slug: string): {
  next?: SpinnerItem;
  previous?: SpinnerItem;
} {
  const index = SPINNER_ITEMS.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return {};
  }
  return {
    next: SPINNER_ITEMS[index + 1],
    previous: SPINNER_ITEMS[index - 1],
  };
}
