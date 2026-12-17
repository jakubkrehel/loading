import { animation, SIZE, type SpinnerName } from "./motion";

export const sin = (t: number) => Math.sin(2 * Math.PI * t);
export const cos = (t: number) => Math.cos(2 * Math.PI * t);
export const wave = (t: number) => (1 - cos(t)) / 2;
export const ease = (t: number) => wave(Math.max(0, Math.min(1, t)) / 2);
export const angle = (x: number, y: number) => Math.atan2(y, x) / (2 * Math.PI);
export const wrap = (t: number) => t - Math.floor(t);

export function beam(t: number) {
  const phase = wrap(t + 0.155);
  if (phase < 0.31) {
    return Math.min(1, 1.48 - 6.4 * Math.abs(phase - 0.155));
  }
  return 0.17 + 0.48 * ((1 - phase) / 0.69) ** 2;
}

export function lines(distance: number, phase: number, count = 5) {
  const index = Math.round(distance / 2.45);
  return Math.abs(distance - 2.45 * index) < 0.57
    ? beam(phase - index / count)
    : 0;
}

export function squareCoverage(dx: number, dy: number, side: number) {
  const overlap = (distance: number) =>
    Math.max(0, Math.min(1, (side + 1) / 2 - Math.abs(distance)));
  return overlap(dx) * overlap(dy);
}

export function sweep(x: number, y: number, t: number) {
  const phase = wrap((x + y + 20) / 42 - t);
  return phase < 0.21 ? 1 : 0.2 + 0.72 * phase;
}

export function trail(t: number, attack: number, release: number) {
  const u = wrap(t + attack);
  return ease(u / attack) * ease((attack + release - u) / release);
}

type Light = (x: number, y: number, time: number, threshold: number) => number;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const TONES = [0, 0.17, 0.3, 0.48, 0.72, 1];

function tone(light: number) {
  if (light < 0.07) {
    return 0;
  }
  if (light < 0.22) {
    return 1;
  }
  if (light < 0.38) {
    return 2;
  }
  if (light < 0.6) {
    return 3;
  }
  return light < 0.85 ? 4 : 5;
}

function pixelMask(side: number, count: number, light: Light) {
  const paths = TONES.map(() => "");
  const center = (side - 1) / 2;
  for (let frame = 0; frame < count; frame++) {
    for (let y = 0; y < side; y++) {
      let start = 0;
      let previous = 0;
      for (let x = 0; x <= side; x++) {
        const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
        const ink =
          x === side
            ? 0
            : tone(light(x - center, y - center, frame / count, threshold));
        if (ink !== previous) {
          if (previous) {
            paths[previous] += `M${start} ${frame * side + y}h${x - start}`;
          }
          previous = ink;
          start = x;
        }
      }
    }
  }
  const rows = paths
    .map((path, i) =>
      path ? `%3Cpath opacity='${TONES[i]}' d='${path}'/%3E` : ""
    )
    .join("");
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www%2Ew3%2Eorg/2000/svg' viewBox='0 -0.5 ${side} ${side * count}' stroke='black' fill='none' preserveAspectRatio='none' shape-rendering='crispEdges'%3E${rows}%3C/svg%3E")`;
}

export function pixels(
  name: SpinnerName,
  count: number,
  light: Light,
  side = 21,
  cells = 1
) {
  const compact = `round(nearest, min(${SIZE}, ${side}px) + 1px, ${cells}px) - 1px`;
  const edge = `round(nearest, ${SIZE}, 1px)`;
  const snapped =
    cells === 1 ? edge : `calc(${compact} + max(0px, ${edge} - ${side}px))`;
  let css: string;
  return () => {
    css ??= `
.ld-${name}-drawing {
  --ld-edge: ${SIZE};
  overflow: hidden;
}
@supports (width: round(nearest, 1px, 1px)) {
  .ld-${name}-drawing {
    --ld-edge: ${snapped};
    width: var(--ld-edge);
    height: var(--ld-edge);
    max-width: 100%;
    max-height: 100%;
  }
}
.ld-${name}-drawing {
  --ld-pitch: max(1px, var(--ld-edge) / ${side});
  --ld-gap: clamp(0px, calc((var(--ld-pitch) - 1px) / 2), calc(var(--ld-pitch) / 4));
  --ld-dot: black calc(100% - var(--ld-gap) - 0.5px), transparent calc(100% - var(--ld-gap) + 0.5px);
  mask: linear-gradient(90deg, var(--ld-dot)), linear-gradient(var(--ld-dot));
  mask-size: var(--ld-pitch) var(--ld-pitch);
  mask-composite: intersect;
}
.ld-${name}-drawing > span {
  display: block;
  background: currentColor;
  height: ${count * 100}%;
  mask: ${pixelMask(side, count, light)} center / 100% 100% no-repeat;
  ${animation(name, `ld-${name}-advance`, `steps(${count})`)}
}
@keyframes ld-${name}-advance {
  to { transform: translateY(-100%); }
}
`;
    return css;
  };
}

export function matrix(
  name: SpinnerName,
  count: number,
  light: Light,
  base = 0.1,
  cells = 5
) {
  const pitch = cells === 5 ? 4 : 3;
  const side = cells * pitch - 1;
  const center = (side - 1) / 2;
  return pixels(
    name,
    count,
    (x, y, t, threshold) => {
      const col = x + center;
      const row = y + center;
      if ((col + 1) % pitch === 0 || (row + 1) % pitch === 0) {
        return 0;
      }
      const index = (i: number) => Math.floor(i / pitch) - (cells - 1) / 2;
      const level =
        base + (1 - base) * light(index(col), index(row), t, threshold);
      return level >= 0.83 ? level : level * (0.72 + 0.9 * threshold);
    },
    side,
    cells
  );
}
