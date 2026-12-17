import type { SpinnerName } from "loading-dev";
import type { ReactNode } from "react";
import type { SpinnerOptions } from "@/lib/catalog";
import { motionOffsetY, opticalScale } from "../../../../src/optical";

function gridLines(radius: number) {
  const count = radius / 8 - 1;
  return Array.from({ length: 2 * count + 1 }, (_, index) => {
    const offset = (index - count) * 8;
    return `M${offset} -${radius}v${2 * radius}M-${radius} ${offset}h${2 * radius}`;
  }).join("");
}

const GRID = gridLines(72);
const CARD_GRID = gridLines(168);

function registrationMarks(r: number) {
  return (
    <>
      <rect
        height={2 * r}
        opacity="0.18"
        strokeDasharray="2 2"
        strokeDashoffset="1"
        width={2 * r}
        x={-r}
        y={-r}
      />
      {radial(4, <path d={`M${r + 8} ${r}h-8v8`} opacity="0.32" />)}
    </>
  );
}

const outerMarks = registrationMarks(72);
const compactMarks = registrationMarks(56);

export function SpinnerGrid({ expanded = false }: { expanded?: boolean }) {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute size-full overflow-visible fill-none stroke-current"
      viewBox={expanded ? "-48 -48 96 96" : "-80 -80 160 160"}
    >
      <g shapeRendering="crispEdges">
        <path d={expanded ? CARD_GRID : GRID} opacity="0.055" />
        <path
          d="M-48 -43v-5h5M43 -48h5v5M48 43v5h-5M-43 48h-5v-5M-2 0h4M0 -2v4"
          opacity="0.32"
        />
        <g className={expanded ? "@max-[10rem]:hidden" : undefined}>
          {outerMarks}
        </g>
        {expanded && <g className="@min-[10rem]:hidden">{compactMarks}</g>}
      </g>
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

const arc = track(10, 2.5);
const face = orbit(12);

function square(radius: number) {
  return <rect height="15.36" rx={radius} width="15.36" x="-7.68" y="-7.68" />;
}

const stepRow = <path d="M-12 0h24" />;

interface GuideProps {
  rows?: SpinnerOptions["rows"];
  size: number;
  slug: SpinnerName;
}

function leap({ size }: GuideProps) {
  const dot = Math.round(size / 4);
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

const five = lattice(5, 96 / 19);
const pixelDisc = orbit(11.5);

const guides: Record<
  SpinnerName,
  ReactNode | ((props: GuideProps) => ReactNode)
> = {
  arc,
  atom: (
    <>
      <circle r="12" />
      {radial(6, <path d="M0 0h14" />)}
    </>
  ),
  beacon: five,
  blocks: [-8.8, 0, 8.8].map((x) =>
    [-8.8, 0, 8.8].map((y) => (
      <rect
        height="6.4"
        key={`${x},${y}`}
        rx="1.5"
        transform={`translate(${x} ${y})`}
        width="6.4"
        x="-3.2"
        y="-3.2"
      />
    ))
  ),
  bloom: lattice(7, 3.6),
  "bouncing-dots": [-9, 0, 9].map((x) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <rect height="12" rx="3" width="6" x="-3" y="-7.32" />
      <path d="M0 -4.32v6" />
    </g>
  )),
  braid: radial(
    2,
    <>
      <path d="M0 0C1.35 1.62 3.625 4.75 6.025 4.75C6.625 4.75 8.5 4.75 8.5 0C8.5 -4.75 6.625 -4.75 6.025 -4.75C3.625 -4.75 1.35 -1.62 0 0" />
      {handles("M8.5 -4.75v9.5", [8.5, -4.75], [8.5, 4.75])}
    </>
  ),
  cascade: [3.5, 7, 10.5].map(orbit),
  chevrons: [-8.25, -2.75, 2.75].map((x) => (
    <path d="M0 -5.5L5.5 0 0 5.5" key={x} transform={`translate(${x} 0)`} />
  )),
  cipher: five,
  "circular-dots": orbit(9.75),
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
  dual: (
    <>
      {orbit(10)}
      {orbit(5.5)}
    </>
  ),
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
  flip: (
    <>
      {square(1.44)}
      <path d="M-11 0h22M0 -11v22" />
    </>
  ),
  gather: radial(
    4,
    <>
      <rect height="9.12" rx="3.36" width="9.12" x="2.88" y="2.88" />
      <path d="M0 0L7.44 7.44" />
    </>
  ),
  glyph: lattice(5, 34 / 7),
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
    <path d="M-11.4 0C-11.4 -10  -6 -10 0 0S11.4 10 11.4 0S6 -10 0 0S-11.4 10 -11.4 0Z" />
  ),
  loading: radial(4, <path d="M0 -9.6L6.4 -6.4 9.6 0" />),
  lockstep: lattice(4, 40 / 7),
  loop: (
    <>
      <path d="M0 0c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4s3.6-4 5.5-4a4 4 0 0 1 0 8c-1.9 0-3.5-1.3-5.5-4Z" />
      {handles(
        "M-2 -2.7L2 2.7M-2 2.7L2 -2.7",
        [-2, -2.7],
        [2, 2.7],
        [-2, 2.7],
        [2, -2.7]
      )}
    </>
  ),
  morph: (
    <>
      {square(1.92)}
      {orbit(7.68)}
    </>
  ),
  offset: <path d="M0 -12L12 0 0 12 -12 0Z" />,
  orbit: (
    <>
      {orbit(9.33)}
      <circle r="3" />
    </>
  ),
  phases: orbit(10),
  pinwheel: five,
  portal: <ellipse rx="11.5" ry="8.75" />,
  pulse: (
    <>
      {orbit(12)}
      <circle r="6" />
    </>
  ),
  radar: face,
  ring: arc,
  ripple: [4, 8, 12].map(orbit),
  scan: <path d="M-4.5 -5.5v11h9v-11Z" />,
  slide: radial(
    4,
    <>
      <path d="M-6.48 -6.48h12.96" />
      <circle cx="-6.48" cy="-6.48" r="4.08" />
    </>
  ),
  snake: arc,
  split: (
    <>
      <circle r="4" />
      <circle cx="-5" r="2.6" />
      <circle cx="5" r="2.6" />
    </>
  ),
  stencil: (
    <>
      {" "}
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
  umbra: pixelDisc,
  vault: (
    <g transform={`scale(${24 / 21})`}>
      <path d="M-10 0 -5 -9H5L10 0 5 9H-5Z" />
    </g>
  ),
  vortex: pixelDisc,
  wave: [-10.56, -5.28, 0, 5.28, 10.56].map((x) => (
    <path d="M0 -12v24" key={x} transform={`translate(${x} 0)`} />
  )),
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
