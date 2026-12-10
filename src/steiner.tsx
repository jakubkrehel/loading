import { SpinnerStyle, spinnerRoot, step } from "./frame";
import { animation, stagger } from "./motion";
import type { SpinnerProps } from "./types";

type Point = [number, number];

const CHAIN = [0, 1, 2, 3, 4, 5];

const SHIFT = 0.3;

const SCALE = 10;

const FIT = 0.84;

const STEPS = 24;

const RATIO = Math.sin(Math.PI / CHAIN.length);

const INNER = (1 - RATIO) / (1 + RATIO);

const LINK = (1 - INNER) / 2;

const TRACK = (1 + INNER) / 2;

function shift([x, y]: Point): Point {
  const real = 1 + SHIFT * x;
  const imaginary = SHIFT * y;
  const size = real * real + imaginary * imaginary;
  return [
    ((x + SHIFT) * real + y * imaginary) / size,
    (y * real - (x + SHIFT) * imaginary) / size,
  ];
}

function image([x, y]: Point, radius: number) {
  const fromPole = Math.hypot(x + 1 / SHIFT, y);
  const along: Point = [
    ((x + 1 / SHIFT) / fromPole) * radius,
    (y / fromPole) * radius,
  ];
  const [nearX, nearY] = shift([x - along[0], y - along[1]]);
  const [farX, farY] = shift([x + along[0], y + along[1]]);
  return {
    radius: (Math.hypot(farX - nearX, farY - nearY) / 2) * SCALE,
    x: ((nearX + farX) / 2) * SCALE,
    y: ((nearY + farY) / 2) * SCALE,
  };
}

function pose(along: number): string {
  const angle = along * 2 * Math.PI;
  const link = image([TRACK * Math.cos(angle), TRACK * Math.sin(angle)], LINK);
  return `translate(${link.x.toFixed(2)}px, ${link.y.toFixed(2)}px) scale(${(link.radius * FIT).toFixed(3)})`;
}

const FRAMES = Array.from(
  { length: STEPS + 1 },
  (_, index) => `${((index * 100) / STEPS).toFixed(2)}% {
    transform: ${pose(index / STEPS)};
  }`
).join("\n  ");

const CORE = image([0, 0], INNER);

const css = `
.ld-steiner-link {
  transform-origin: center;
  ${animation("steiner", "ld-steiner-roll", "linear")}
  animation-delay: ${stagger("steiner", CHAIN.length)};
}

@keyframes ld-steiner-roll {
  ${FRAMES}
}
`;

export function Steiner(props: SpinnerProps) {
  return (
    <>
      <SpinnerStyle name="steiner">{css}</SpinnerStyle>
      <svg
        {...spinnerRoot("steiner", props)}
        fill="currentColor"
        role="presentation"
        viewBox="0 0 24 24"
      >
        <circle
          cx={12 + CORE.x}
          cy={12 + CORE.y}
          opacity="0.2"
          r={CORE.radius * FIT}
        />
        {CHAIN.map((link) => (
          <circle
            className="ld-steiner-link"
            cx="12"
            cy="12"
            key={link}
            r="1"
            style={{ ...step(link), transform: pose(link / CHAIN.length) }}
          />
        ))}
      </svg>
    </>
  );
}
