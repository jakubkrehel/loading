import type { SquareArtwork } from "../src/squares";

export const circuit: SquareArtwork = {
  beats: 12,
  dim: 0.14,
  length: 11,
  rows: [
    [0, 1, 2, 3],
    [11, null, null, 4],
    [10, null, null, 5],
    [9, 8, 7, 6],
  ],
};

export const counterturn: SquareArtwork = {
  beats: 12,
  dim: 0.12,
  length: 5,
  rows: [
    [0, 1, 2, 3],
    [11, 0, 9, 4],
    [10, 3, 6, 5],
    [9, 8, 7, 6],
  ],
};

export const diamond: SquareArtwork = {
  beats: 4,
  dim: 0.2,
  length: 2,
  tile: 11,
  rows: [
    [null, null, 0, null, null],
    [null, 3, null, 1, null],
    [2, null, null, null, 2],
    [null, 1, null, 3, null],
    [null, null, 0, null, null],
  ],
};

export const drizzle: SquareArtwork = {
  beats: 10,
  dim: 0.1,
  length: 5,
  rows: [
    [0, 6, 3, 8, 5],
    [2, 8, 5, 0, 7],
    [4, 0, 7, 2, 9],
    [6, 2, 9, 4, 1],
    [8, 4, 1, 6, 3],
  ],
};

export const echo: SquareArtwork = {
  beats: 3,
  clearBeforeRepeat: true,
  dim: 0.12,
  length: 2,
  rows: [
    [2, 2, 2, 2, 2],
    [2, 1, 1, 1, 2],
    [2, 1, 0, 1, 2],
    [2, 1, 1, 1, 2],
    [2, 2, 2, 2, 2],
  ],
};

export const flare: SquareArtwork = {
  beats: 4,
  dim: 0.18,
  length: 2,
  rows: [
    [3, null, 1, null, 3],
    [null, 2, 0, 2, null],
    [1, 0, "fixed", 0, 1],
    [null, 2, 0, 2, null],
    [3, null, 1, null, 3],
  ],
};

export const loom: SquareArtwork = {
  beats: 4,
  dim: 0.13,
  length: 2,
  rows: [
    [0, 1, 2, 3],
    [3, 2, 1, 0],
    [0, 1, 2, 3],
    [3, 2, 1, 0],
  ],
};

export const ribbon: SquareArtwork = {
  beats: 7,
  clearBeforeRepeat: true,
  dim: 0.12,
  length: 2,
  rows: [
    [2, 3, 4, 5, 6],
    [1, 2, 3, 4, 5],
    [0, 1, 2, 3, 4],
    [1, 2, 3, 4, 5],
    [2, 3, 4, 5, 6],
  ],
};

export const slalom: SquareArtwork = {
  beats: 16,
  dim: 0.12,
  length: 4,
  rows: [
    [0, 1, 2, 3],
    [15, 6, 5, 4],
    [14, 7, 8, 9],
    [13, 12, 11, 10],
  ],
};

export const sweep: SquareArtwork = {
  beats: 16,
  dim: 0.1,
  length: 6,
  rows: [
    [14, 15, 0, 1, 2],
    [13, 14, 0, 2, 3],
    [12, 12, "fixed", 4, 4],
    [11, 10, 8, 6, 5],
    [10, 9, 8, 7, 6],
  ],
};
