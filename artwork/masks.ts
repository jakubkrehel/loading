import {
  GLYPH_PITCH,
  LISSAJOUS,
  LOCKSTEP_PITCH,
  VAULT,
} from "../src/geometry.ts";
import {
  angle,
  beam,
  cos,
  ease,
  lines,
  matrix,
  pixels,
  sin,
  squareCoverage,
  sweep,
  trail,
  wave,
  wrap,
} from "./pixels.ts";

export const beacon = matrix(
  8,
  (x, y, t) => {
    if (!x && !y) {
      return 0.1 + 0.3 * wave(t * 2);
    }
    return trail(t - angle(x, y), 0.11, 0.58);
  },
  0.14
);

export const bloom = matrix(
  12,
  (x, y, t) => {
    const r = Math.hypot(x, y);
    const petals = r ? cos(4 * angle(x, y) - t) : 0;
    const radius = 2.15 + petals * 0.93;
    return Math.exp(-(((r - radius) / 0.98) ** 2));
  },
  0.055,
  7
);

export const cipher = matrix(
  4,
  (x, y, t) => {
    const u = Math.abs(x);
    const v = Math.abs(y);
    const marks = [
      u === v || u + v === 3,
      u + v === 2 || u + v === 0,
      u === 0 || v === 0 || u + v === 4,
      (u === 2 && v !== 0) || (v === 2 && u !== 0),
    ];
    return Number(marks[Math.floor(4 * t)]);
  },
  0.065
);

export const glyph = pixels(48, (x, y, t) => {
  const col = Math.round(x / GLYPH_PITCH);
  const row = Math.round(y / GLYPH_PITCH);
  const radius = Math.abs(col) + Math.abs(row);
  const marks = [
    col === 0 || row === 0,
    radius === 2,
    Math.abs(col) === Math.abs(row),
    Math.max(Math.abs(col), Math.abs(row)) === 2,
  ];
  const phase = 4 * t + 0.12 * radius;
  const i = Math.floor(phase);
  const a = Number(marks[i % 4]);
  const b = Number(marks[(i + 1) % 4]);
  const side = (3 + 11 * (a + (b - a) * ease(phase - i))) / 4;
  return (
    squareCoverage(x - col * GLYPH_PITCH, y - row * GLYPH_PITCH, side) *
    sweep(x, y, t)
  );
});

export const hourglass = matrix(
  12,
  (x, y, t) => {
    const u = Math.abs(x);
    const v = Math.abs(y);
    if (u > v) {
      return 0;
    }
    const time = 2 * wrap(t);
    const row = time < 1 ? y : -y;
    const flow = wrap(time);
    if (row === 0) {
      return 0.25 + 0.75 * wave(2 * time);
    }
    const order = v === 1 ? 0.15 * u : 0.32 + 0.15 * u;
    const pour = ease((flow - order) / 0.36);
    return row < 0 ? 1 - pour : pour;
  },
  0.07
);

export const knot = matrix(16, (x, y, t) => {
  const dx = Math.abs(x) - Math.abs(1.84 * cos(t));
  const dy = y - 1.7 * sin(t * 2);
  return Math.exp(-(dx * dx + dy * dy) / 1.64);
});

export const lenticular = pixels(48, (x, y, t) => {
  const u = x * cos(t) + y * sin(t);
  const v = y * cos(t) - x * sin(t);
  const r = Math.hypot(x, y);
  if (r > 10.35) {
    return 0;
  }
  return lines(v + 0.035 * u * u, t - u / 43, 8);
});

export const lissajous = pixels(
  36,
  (x, y, t) => {
    const u = x / LISSAJOUS.halfWidth;
    const curve =
      2 * LISSAJOUS.halfHeight * u * Math.sqrt(Math.max(0, 1 - u * u));
    const r = Math.min(Math.abs(y - curve), Math.abs(y + curve));
    const end = Math.hypot(Math.abs(x) - 6.8, y / 2.4);
    const onCurve = Math.abs(x) > 8 ? Math.abs(end - 4.2) < 0.86 : r < 1.4;
    return onCurve ? beam(t - angle(Math.abs(x) - 5.5, y)) : 0;
  },
  LISSAJOUS.side
);

const corners = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];

export const lockstep = pixels(48, (x, y, t) => {
  const phase = t * 4;
  const step = Math.floor(phase);
  let light = 0;
  for (let i = 0; i < 3; i++) {
    const offset = ease((phase - step) * 2.52 - (2 - i) * 0.75);
    const a = corners[(step + i) % 4];
    const b = corners[(step + i + 1) % 4];
    const center = (j: number) =>
      LOCKSTEP_PITCH + (LOCKSTEP_PITCH / 2) * (a[j] + (b[j] - a[j]) * offset);
    const dx = Math.abs(x) - center(0);
    const dy = Math.abs(y) - center(1);
    light = Math.max(light, squareCoverage(dx, dy, 3.75));
  }
  return light * sweep(x, y, t);
});

export const offset = pixels(32, (x, y, t, b) => {
  const u = x * cos(t) - y * sin(t);
  return Math.abs(x) + Math.abs(y) < 13 ? Number((u + 9) / 18 > b) : 0;
});

export const pinwheel = matrix(12, (x, y, t) => {
  const r = Math.hypot(x, y);
  if (!r) {
    return 0.92;
  }
  return wave(t - 2 * angle(x, y) - 0.16 * r) ** 2;
});

export const portal = pixels(
  32,
  (x, y, t) => {
    const radius = Math.hypot(x, y);
    return radius < 11.6 ? lines(radius - 3.8, t - angle(x, y)) : 0;
  },
  23
);

export const stencil = pixels(48, (x, y, t) => {
  const a = Math.abs(x) + Math.abs(y);
  const b = Math.max(Math.abs(x), Math.abs(y));
  const radius = b + (a - b) * wave(t);
  return radius < 10.4 ? lines(radius - 1.65, 2 * t - (x + y) / 52, 4) : 0;
});

export const tide = matrix(8, (x, y, t) =>
  trail(t + 0.25 - (Math.abs(x) + Math.abs(y)) / 4.5, 0.23, 0.5)
);

export const umbra = pixels(36, (x, y, t, b) => {
  const r = Math.hypot(x, y);
  const shade = Math.hypot(x - 6 * cos(t), y - 5 * sin(t));
  return r < 10.1 ? Number((shade - 2) / 10 > b) : 0;
});

export const vault = pixels(24, (x, y, t) => {
  const row = Math.abs(y);
  const distance = Math.max(row, (Math.sqrt(3) * Math.abs(x) + row) / 2);
  const ring = Math.min(VAULT.ringCount, Math.round(distance / VAULT.spacing));
  if (Math.abs(distance - ring * VAULT.spacing) >= 0.5) {
    return 0;
  }
  const phase = ring / (VAULT.ringCount + 1);
  return 0.17 + 0.83 * trail(t - phase, 0.25, 0.5);
});

export const vortex = pixels(40, (x, y, t, b) => {
  const r = Math.hypot(x, y);
  const phase = 2 * angle(x, y) + r / 6 - t;
  if (r > 10.5) {
    return 0;
  }
  return wrap(phase) < 0.14 ? 1 : Number(wave(phase) ** 2 > b);
});
