import { crc32, deflateSync } from "node:zlib";
import { matrixGrid, PIXEL_SIDE } from "../src/geometry.ts";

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

function uint32(value: number) {
  const bytes = Buffer.alloc(4);
  bytes.writeUInt32BE(value);
  return bytes;
}

function chunk(tag: string, data: Buffer) {
  const body = Buffer.concat([Buffer.from(tag), data]);
  return Buffer.concat([uint32(data.length), body, uint32(crc32(body))]);
}

export function pixels(count: number, light: Light, side: number = PIXEL_SIDE) {
  const height = side * count;
  const center = (side - 1) / 2;
  const rowBytes = 1 + side;
  const rows = Buffer.alloc(rowBytes * height);
  for (let frame = 0; frame < count; frame++) {
    for (let y = 0; y < side; y++) {
      const offset = (frame * side + y) * rowBytes + 1;
      for (let x = 0; x < side; x++) {
        const threshold = (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16;
        rows[offset + x] = tone(
          light(x - center, y - center, frame / count, threshold)
        );
      }
    }
  }
  const header = Buffer.concat([
    uint32(side),
    uint32(height),
    Buffer.from([8, 3, 0, 0, 0]),
  ]);
  const png = Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"),
    chunk("IHDR", header),
    chunk("PLTE", Buffer.alloc(TONES.length * 3)),
    chunk("tRNS", Buffer.from(TONES.map((alpha) => Math.round(alpha * 255)))),
    chunk("IDAT", deflateSync(rows)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  return { count, side, data: png.toString("base64") };
}

export function matrix(
  count: number,
  light: Light,
  base = 0.1,
  cells: 5 | 7 = 5
) {
  const { pitch, side } = matrixGrid(cells);
  const center = (side - 1) / 2;
  return pixels(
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
    side
  );
}
