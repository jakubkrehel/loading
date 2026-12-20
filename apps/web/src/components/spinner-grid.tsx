import type { SpinnerName } from "loading-dev";
import {
  ARC,
  ATOM_ORBITS,
  BLOCKS,
  CASCADE,
  CHEVRONS,
  DOT,
  DUAL_INNER_RADIUS,
  GLYPH_PITCH,
  LISSAJOUS,
  LOCKSTEP_PITCH,
  LOOP_PATH,
  matrixGrid,
  motionOffsetY,
  ORBIT,
  opticalScale,
  PIXEL_SIDE,
  SLIDE,
  SPLIT,
  SQUARE,
  squareGrid,
  VAULT,
} from "loading-dev/geometry";
import type { ReactNode } from "react";
import type { SpinnerOptions } from "@/lib/catalog";

export const CARD_PREVIEW_SIZE = 48;
const CARD_PREVIEW_RADIUS = CARD_PREVIEW_SIZE / 2;
const CARD_GRID_STEP = 8;
const CARD_GRID_RADIUS = 168;
const CENTERLINE_START = CARD_PREVIEW_RADIUS + CARD_GRID_STEP;

function gridLines(radius: number, step: number) {
  const count = Math.ceil(radius / step) - 1;
  return Array.from({ length: 2 * count + 1 }, (_, index) => {
    const offset = (index - count) * step;
    return `M${offset} -${radius}v${2 * radius}M-${radius} ${offset}h${2 * radius}`;
  }).join("");
}

const PREVIEW_GRID = gridLines(72, 8);
const CARD_GRID = gridLines(CARD_GRID_RADIUS, CARD_GRID_STEP);

const gridShade = (percent: number) =>
  `color-mix(in srgb, var(--color-content) ${percent}%, var(--color-surface))`;

const frameStroke = {
  stroke: gridShade(21),
  strokeDasharray: "2 2",
  strokeDashoffset: "-1",
};

function registrationMarks(r: number) {
  return (
    <>
      <rect {...frameStroke} height={2 * r} width={2 * r} x={-r} y={-r} />
      {radial(4, <path d={`M${r + 8} ${r}h-8v8`} stroke={gridShade(35)} />)}
    </>
  );
}

function crosshairs(radius: number) {
  return (
    <g stroke={gridShade(35)}>
      {radial(4, <path d={`M${radius - 5} ${radius}h5v-5`} />)}
      <path d="M-2 0h4M0 -2v4" />
    </g>
  );
}

export function CardGridDefinitions() {
  return (
    <svg aria-hidden className="absolute size-0">
      <defs>
        <g id="card-grid">
          <path
            d={CARD_GRID}
            stroke={`light-dark(${gridShade(5.5)}, ${gridShade(7)})`}
          />
          {crosshairs(CARD_PREVIEW_RADIUS)}
          {radial(
            4,
            <path
              {...frameStroke}
              d={`M${CENTERLINE_START} 0H${CARD_GRID_RADIUS}`}
            />
          )}
        </g>
      </defs>
    </svg>
  );
}

export function SpinnerGrid({ expanded = false }: { expanded?: boolean }) {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute size-full overflow-visible fill-none"
      shapeRendering="crispEdges"
      viewBox={expanded ? undefined : "-80 -80 160 160"}
    >
      {expanded ? (
        <>
          <g clipPath="inset(0.5px) view-box">
            <use href="#card-grid" x="50%" y="50%" />
          </g>
          <rect {...frameStroke} height="100%" width="100%" />
        </>
      ) : (
        <>
          <path d={PREVIEW_GRID} stroke={gridShade(4)} />
          {crosshairs(48)}
          {registrationMarks(72)}
        </>
      )}
    </svg>
  );
}

function handles(path: string, ...positions: [number, number][]) {
  return (
    <g
      stroke="light-dark(#d34262, #ff7996)"
      strokeDasharray="none"
      strokeOpacity="1"
      strokeWidth="0.18"
    >
      <path d={path} />
      {positions.map(([x, y]) => (
        <circle
          cx={x}
          cy={y}
          fill="var(--color-surface)"
          key={`${x},${y}`}
          r="0.34"
        />
      ))}
    </g>
  );
}

function radial(count: number, marks: ReactNode) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index * 360) / count;
    return (
      <g key={angle} transform={`rotate(${angle})`}>
        {marks}
      </g>
    );
  });
}

function orbit(radius: number) {
  return <circle key={radius} r={radius} />;
}

function track(radius: number, width: number) {
  return (
    <>
      <g strokeDasharray="none" strokeOpacity="0.42">
        <circle r={radius + width / 2} />
        <circle r={radius - width / 2} />
      </g>
      {orbit(radius)}
    </>
  );
}

const arc = track(ARC.radius, ARC.stroke);
const face = orbit(12);

const squareSide = (SQUARE.side * 24) / 100;
function square(radius: number) {
  return (
    <rect
      height={squareSide}
      rx={radius * 24}
      width={squareSide}
      x={-squareSide / 2}
      y={-squareSide / 2}
    />
  );
}

const stepRow = <path d="M-12 0h24" />;

interface GuideProps {
  rows?: SpinnerOptions["rows"];
  size: number;
  slug: SpinnerName;
}

function leap({ size }: GuideProps) {
  const dot = Math.round(size * DOT.diameter);
  const radius = ((size - dot) * 12) / size;
  return (
    <path d={`M${-radius} 0a${radius} ${radius} 0 0 1 ${2 * radius} 0Z`} />
  );
}

function lattice(count: number, pitch: number) {
  const edge = (pitch * (count - 1)) / 2;
  const lines = Array.from({ length: count }, (_, i) => {
    const axis = i * pitch - edge;
    return `M${axis} -13v2M${axis} 11v2M-13 ${axis}h2M11 ${axis}h2`;
  });
  return (
    <>
      <path d={lines.join("")} strokeDasharray="none" />
      <rect height={edge * 2} width={edge * 2} x={-edge} y={-edge} />
    </>
  );
}

function matrixGuide(count: 5 | 7) {
  const { pitch, side } = matrixGrid(count);
  return lattice(count, (24 * pitch) / side);
}

function squareGuide(count: number) {
  const { pitch, side } = squareGrid(count);
  return ({ size }: GuideProps) =>
    lattice(count, (24 * Math.round((size * pitch) / side)) / size);
}

const threeSquares = squareGuide(3);
const fourSquares = squareGuide(4);
const fiveSquares = squareGuide(5);
const five = matrixGuide(5);
const blockSize = (24 * (1 - (BLOCKS.side - 1) * BLOCKS.gap)) / BLOCKS.side;
const blockCenters = Array.from(
  { length: BLOCKS.side },
  (_, i) => (i - (BLOCKS.side - 1) / 2) * (blockSize + 24 * BLOCKS.gap)
);
const dotSize = DOT.diameter * 24;
const dotPitch = (DOT.diameter + DOT.gap) * 24;
const bounceTop = DOT.to * dotSize;
const bounceTravel = (DOT.from - DOT.to) * dotSize;
const slidePitch = (24 * (SLIDE.dot + SLIDE.gap)) / 100;
const slideStart = -slidePitch / 2;
const pixelDisc = orbit(11.5);
const vaultHeight = VAULT.ringCount * VAULT.spacing;
const vaultRadius = Math.round((2 * vaultHeight) / Math.sqrt(3));

function pixelGuideScale(side: number, halfWidth: number, halfHeight: number) {
  return `scale(${(2 * halfWidth) / side} ${(2 * halfHeight) / side})`;
}

const guides: Record<
  SpinnerName,
  ReactNode | ((props: GuideProps) => ReactNode)
> = {
  arc,
  atom: (
    <>
      <circle r="12" />
      {radial(2 * ATOM_ORBITS, <path d="M0 0h14" />)}
    </>
  ),
  beacon: five,
  blocks: blockCenters.map((x) =>
    blockCenters.map((y) => (
      <rect
        height={blockSize}
        key={`${x},${y}`}
        rx={24 * BLOCKS.radius}
        transform={`translate(${x} ${y})`}
        width={blockSize}
        x={-blockSize / 2}
        y={-blockSize / 2}
      />
    ))
  ),
  bloom: matrixGuide(7),
  "bouncing-dots": [-dotPitch, 0, dotPitch].map((x) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <rect
        height={bounceTravel + dotSize}
        rx={dotSize / 2}
        width={dotSize}
        x={-dotSize / 2}
        y={bounceTop - dotSize / 2}
      />
      <path d={`M0 ${bounceTop}v${bounceTravel}`} />
    </g>
  )),
  braid: radial(
    2,
    <>
      <path d="M0 0C1.35 1.62 3.625 4.75 6.025 4.75C6.625 4.75 8.5 4.75 8.5 0C8.5 -4.75 6.625 -4.75 6.025 -4.75C3.625 -4.75 1.35 -1.62 0 0" />
      {handles("M8.5 -4.75v9.5", [8.5, -4.75], [8.5, 4.75])}
    </>
  ),
  cascade: CASCADE.radii.map(orbit),
  chevrons: CHEVRONS.map((x) => (
    <path
      d="M0 -5.5L5.5 0 0 5.5"
      key={x}
      transform={`translate(${x - 12} 0)`}
    />
  )),
  cipher: five,
  circuit: threeSquares,
  "circular-dots": orbit(9.75),
  clasp: threeSquares,
  classic: (
    <>
      <circle r="5.53" />
      {orbit(11.29)}
    </>
  ),
  "classic-v2": (
    <>
      <circle r="6" />
      {orbit(12)}
    </>
  ),
  clock: face,
  comet: track(10.56, 2.88),
  compass: (
    <>
      <circle r="6" />
      {orbit(12)}
    </>
  ),
  counterturn: fourSquares,
  diamond: fiveSquares,
  drizzle: fiveSquares,
  dual: (
    <>
      {orbit(ARC.radius)}
      {orbit(DUAL_INNER_RADIUS)}
    </>
  ),
  echo: fiveSquares,
  eclipse: (
    <>
      <circle cx="-7.2" r="4.8" />
      <circle cx="7.2" r="4.8" />
      <path d="M-7.2 0h14.4" />
    </>
  ),
  fill: (
    <>
      {orbit(7.5)}
      <circle r="11.5" />
    </>
  ),
  flare: fiveSquares,
  flip: (
    <>
      {square(SQUARE.flipRadius)}
      <path d="M-11 0h22M0 -11v22" />
    </>
  ),
  fold: threeSquares,
  gather: radial(
    4,
    <>
      <rect height="9.12" rx="3.36" width="9.12" x="2.88" y="2.88" />
      <path d="M0 0L7.44 7.44" />
    </>
  ),
  glint: fourSquares,
  glyph: lattice(5, (24 * GLYPH_PITCH) / PIXEL_SIDE),
  halves: (
    <>
      {orbit(7)}
      <path d="M-10.5 0h21" />
    </>
  ),
  hexad: radial(6, <path d="M0 -9L7.794 -4.5M0 -9v4.5" />),
  hourglass: five,
  jam: orbit(8.5),
  knot: five,
  leap,
  lenticular: pixelDisc,
  "linear-dots": stepRow,
  lissajous: (
    <path
      d="M-12 0C-12 -16 -6 -16 0 0S12 16 12 0S6 -16 0 0S-12 16 -12 0Z"
      transform={pixelGuideScale(
        LISSAJOUS.side,
        LISSAJOUS.halfWidth,
        LISSAJOUS.halfHeight
      )}
    />
  ),
  loading: radial(4, <path d="M0 -9.6L6.4 -6.4 9.6 0" />),
  lockstep: lattice(4, (24 * LOCKSTEP_PITCH) / PIXEL_SIDE),
  loom: fourSquares,
  loop: (
    <>
      <path d={LOOP_PATH} transform="translate(-12 -12)" />
      {handles(
        "M-2 -2.7L2 2.7M-2 2.7L2 -2.7",
        [-2, -2.7],
        [2, 2.7],
        [-2, 2.7],
        [2, -2.7]
      )}
    </>
  ),
  meter: fiveSquares,
  morph: (
    <>
      {square(SQUARE.morphRadius)}
      {orbit(squareSide / 2)}
    </>
  ),
  offset: <path d="M0 -12L12 0 0 12 -12 0Z" />,
  orbit: (
    <>
      {orbit(12 * (1 - (2 * ORBIT.inset) / 100 - ORBIT.stroke))}
      <circle r="3" />
    </>
  ),
  phases: orbit(10),
  pinwheel: five,
  pivot: threeSquares,
  portal: pixelDisc,
  pulse: (
    <>
      {orbit(12)}
      <circle r="6" />
    </>
  ),
  quilt: fourSquares,
  radar: face,
  ribbon: fiveSquares,
  ring: arc,
  ripple: [4, 8, 12].map(orbit),
  scan: <path d="M-4.5 -5.5v11h9v-11Z" />,
  shutter: fourSquares,
  slalom: fourSquares,
  slide: radial(
    4,
    <>
      <path d={`M${slideStart} ${slideStart}h${slidePitch}`} />
      <circle cx={slideStart} cy={slideStart} r={(12 * SLIDE.dot) / 100} />
    </>
  ),
  snake: arc,
  spiral: threeSquares,
  split: (
    <>
      <circle r={SPLIT.radius} />
      <circle cx={-SPLIT.offset} r={SPLIT.radius * SPLIT.scale} />
      <circle cx={SPLIT.offset} r={SPLIT.radius * SPLIT.scale} />
    </>
  ),
  stack: threeSquares,
  stencil: (
    <>
      <rect height="24" width="24" x="-12" y="-12" />
      <path d="M0 -12L12 0 0 12 -12 0Z" />
    </>
  ),
  steps: ({ rows }) =>
    rows === "double" ? (
      <>
        <g transform="translate(0 -4)">{stepRow}</g>
        <g transform="translate(0 4)">{stepRow}</g>
      </>
    ) : (
      stepRow
    ),
  swirl: radial(4, <path d="M-8.25 -8.25h16.5" />),
  tide: five,
  trace: radial(
    4,
    <>
      <path d="M-5.7 -10.5H5.7a4.8 4.8 0 0 1 4.8 4.8" />
      {handles("M5.7 -10.5h2.65M10.5 -5.7v-2.65", [8.35, -10.5], [10.5, -8.35])}
    </>
  ),
  turn: threeSquares,
  umbra: pixelDisc,
  vault: (
    <path
      d="M-12 0 -6 -12H6L12 0 6 12H-6Z"
      transform={pixelGuideScale(PIXEL_SIDE, vaultRadius, vaultHeight)}
    />
  ),
  vortex: pixelDisc,
  wave: [-10.56, -5.28, 0, 5.28, 10.56].map((x) => (
    <path d="M0 -12v24" key={x} transform={`translate(${x} 0)`} />
  )),
  zipper: fiveSquares,
};

export function SpinnerGuides(props: GuideProps) {
  const { slug } = props;
  const size = props.size * opticalScale(slug);
  const guide = guides[slug];
  const drawing =
    typeof guide === "function" ? guide({ ...props, size }) : guide;
  const offset = motionOffsetY(slug);

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute overflow-visible fill-none stroke-current"
      height={size}
      strokeDasharray="0.85 0.75"
      strokeOpacity="0.55"
      strokeWidth="0.23"
      viewBox="-12 -12 24 24"
      width={size}
    >
      {offset ? (
        <g
          className="motion-reduce:transform-none"
          transform={`translate(0 ${offset * 24})`}
        >
          {drawing}
        </g>
      ) : (
        drawing
      )}
    </svg>
  );
}
