import { expect, test } from "vitest";
import { squarePattern } from "../src/squares";

const trail = { dim: 0.1, length: 1 };

test("square patterns reject rows that do not fit the grid", () => {
  const rows = [[0, 1], [1]];
  expect(() => squarePattern("drizzle", rows, trail)).toThrow("square grid");
});

test("a missing beat cannot leave a frame without a highlight", () => {
  const rows = [
    [0, 1],
    [3, 0],
  ];
  expect(() => squarePattern("drizzle", rows, trail)).toThrow("missing beat 2");
});

test("a trail must finish before the pattern repeats", () => {
  const rows = [
    [0, 1],
    [1, 0],
  ];
  expect(() => squarePattern("drizzle", rows, { ...trail, length: 2 })).toThrow(
    "trail"
  );
});
