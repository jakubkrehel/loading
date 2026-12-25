import { expect, test } from "vitest";
import * as patterns from "../artwork/squares";
import { squareGrid } from "../src/geometry";

test.each(Object.entries(patterns))(
  "%s has a complete square animation",
  (_name, pattern) => {
    const { beats, dim, length, rows, tile } = pattern;
    const grid = squareGrid(rows.length);
    for (const row of rows) {
      expect(row).toHaveLength(rows.length);
    }

    expect(tile ?? grid.tile).toBeGreaterThan(0);
    expect(tile ?? grid.tile).toBeLessThan(grid.pitch);

    const phases = rows.flat().filter((beat) => typeof beat === "number");

    expect(new Set(phases)).toEqual(
      new Set(Array.from({ length: beats }, (_, i) => i))
    );
    expect(Number.isInteger(length)).toBe(true);
    expect(length).toBeGreaterThanOrEqual(1);
    expect(length).toBeLessThan(beats);
    expect(dim).toBeGreaterThanOrEqual(0);
    expect(dim).toBeLessThan(1);
  }
);
