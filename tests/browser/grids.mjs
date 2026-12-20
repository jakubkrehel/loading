import assert from "node:assert/strict";
import { test } from "node:test";
import { measure, opacityFrames } from "./fixture.mjs";

const squareGrids = {
  circuit: { side: 4, cells: 12, steps: 12 },
  counterturn: { side: 4, cells: 16, steps: 12 },
  diamond: { side: 5, cells: 8, steps: 4 },
  drizzle: { side: 5, cells: 25, steps: 10 },
  echo: { side: 5, cells: 25, steps: 5, litSteps: 3 },
  flare: { side: 5, cells: 17, steps: 4 },
  loom: { side: 4, cells: 16, steps: 4 },
  meter: { side: 5, cells: 25, steps: 10 },
  ribbon: { side: 5, cells: 25, steps: 9, litSteps: 7 },
  slalom: { side: 4, cells: 16, steps: 16 },
  sweep: { side: 5, cells: 25, steps: 16 },
};

for (const [name, expected] of Object.entries(squareGrids)) {
  test(`${name} keeps solid, separated squares inside its frame`, () => {
    const samples = measure((spinner, slug) => {
      const sizes = [
        1, 2, 6, 7, 8, 9, 10.75, 13.75, 14, 16, 20, 24, 40, 48, 96,
      ];
      return sizes.map((size) => {
        const { root, drawing, cells } = spinner(slug, size);
        const frame = root.getBoundingClientRect();
        const grid = getComputedStyle(drawing);
        const boxes = cells.map((cell) => cell.getBoundingClientRect());
        const solid = cells.every((cell) => {
          const style = getComputedStyle(cell);
          return (
            !cell.children.length &&
            style.borderRadius === "0px" &&
            style.backgroundColor === style.color &&
            style.maskImage === "none"
          );
        });
        const inside = boxes.every(
          (box) =>
            box.width > 0 &&
            box.width === box.height &&
            box.width === boxes[0].width &&
            box.left >= frame.left &&
            box.top >= frame.top &&
            box.right <= frame.right &&
            box.bottom <= frame.bottom
        );
        const separated = boxes.every((box, i) =>
          boxes
            .slice(i + 1)
            .every(
              (other) =>
                Math.abs(box.x - other.x) > box.width ||
                Math.abs(box.y - other.y) > box.height
            )
        );
        return {
          size,
          solid,
          inside,
          separated,
          cells: cells.length,
          columns: grid.gridTemplateColumns,
          rows: grid.gridTemplateRows,
        };
      });
    }, name);
    for (const sample of samples) {
      const label = `${name} at ${sample.size}px`;
      assert.equal(sample.columns, sample.rows, label);
      assert.equal(sample.columns.split(" ").length, expected.side, label);
      assert.equal(sample.cells, expected.cells, label);
      assert.ok(sample.solid, label);
      assert.ok(sample.inside, label);
      assert.ok(sample.separated, label);
    }
  });

  test(`${name} holds every beat and restarts on time`, () => {
    const { steps, litSteps = steps } = expected;
    const { frames, restart } = measure(
      (spinner, { slug, count }) => {
        const { animations, seek } = spinner(slug);
        const read = (beat) => {
          seek(beat / count);
          return animations.map((a) =>
            Number(getComputedStyle(a.effect.target).opacity)
          );
        };
        return {
          frames: Array.from({ length: count }, (_, i) => [
            read(i),
            read(i + 0.99),
          ]),
          restart: read(count),
        };
      },
      { slug: name, count: steps }
    );
    const seen = new Set();
    for (const [i, [start, end]] of frames.entries()) {
      assert.deepEqual(end, start, `beat ${i} changed early`);
      assert.equal(start.includes(1), i < litSteps, `highlight at beat ${i}`);
      seen.add(start.join(","));
    }
    assert.equal(seen.size, steps);
    assert.deepEqual(restart, frames[0][0]);
    if (litSteps < steps) {
      assert.equal(new Set(frames.at(-1)[0]).size, 1, "trail still visible");
    }
  });
}

test("Meter uses the standard grid squares and Diamond keeps the same spacing between centers", () => {
  const gridWeights = measure((spinner) =>
    [40, 48].map((size) =>
      ["diamond", "drizzle", "meter"].map((name) => {
        const { drawing: grid } = spinner(name, size);
        const width = grid.firstElementChild.getBoundingClientRect().width;
        return {
          width,
          pitch: width + Number.parseFloat(getComputedStyle(grid).columnGap),
        };
      })
    )
  );
  for (const [diamond, drizzle, meter] of gridWeights) {
    assert.deepEqual(meter, drizzle);
    assert.ok(diamond.width > drizzle.width);
    assert.equal(diamond.pitch, drizzle.pitch);
  }
});

test("Ribbon travels one column per beat until its trailing corners clear", () => {
  const ribbon = opacityFrames("ribbon", squareGrids.ribbon.steps);
  const dim = Math.min(...ribbon[0]);
  for (const [beat, frame] of ribbon.entries()) {
    for (const [i, level] of frame.entries()) {
      const x = i % 5;
      const y = Math.floor(i / 5);
      const distance = beat - x - Math.abs(y - 2);
      assert.equal(level === 1, distance === 0);
      assert.equal(level > dim, distance === 0 || distance === 1);
    }
  }
});

test("Drizzle balances the five falling drops across alternating beats", () => {
  const drizzle = opacityFrames("drizzle", squareGrids.drizzle.steps);
  for (const frame of drizzle) {
    const drops = frame.filter((level) => level === 1).length;
    assert.ok(drops === 2 || drops === 3);
  }
});

test("Flare lights a plus then an X with full-size squares and a steady center", () => {
  const flare = measure((spinner) => {
    const { cells, seek } = spinner("flare");
    const center = cells[8];
    const side = center.getBoundingClientRect().width;
    return Array.from({ length: 4 }, (_, i) => {
      seek(i / 4);
      if (
        cells.some((cell) => {
          const { width, height } = cell.getBoundingClientRect();
          return width !== side || height !== side;
        })
      ) {
        return "resized";
      }
      return cells
        .filter((cell) => getComputedStyle(cell).opacity === "1")
        .map((cell) => {
          const style = getComputedStyle(cell);
          return `${style.gridRowStart}/${style.gridColumnStart}`;
        });
    });
  });
  assert.deepEqual(flare, [
    ["2/3", "3/2", "3/3", "3/4", "4/3"],
    ["1/3", "3/1", "3/3", "3/5", "5/3"],
    ["2/2", "2/4", "3/3", "4/2", "4/4"],
    ["1/1", "1/5", "3/3", "5/1", "5/5"],
  ]);
});

test("Circuit lights all twelve positions clockwise around an empty center", () => {
  const circuit = measure((spinner) => {
    const { cells, levels } = spinner("circuit");
    return cells.map((_, i) => {
      const frame = levels((i + 0.5) / cells.length);
      const peak = getComputedStyle(cells[frame.indexOf(Math.max(...frame))]);
      return `${peak.gridRowStart}/${peak.gridColumnStart}`;
    });
  });
  assert.deepEqual(circuit, [
    "1/1",
    "1/2",
    "1/3",
    "1/4",
    "2/4",
    "3/4",
    "4/4",
    "4/3",
    "4/2",
    "4/1",
    "3/1",
    "2/1",
  ]);
});

test("Meter never lights a square above a gap", () => {
  for (const [i, levels] of opacityFrames("meter", 40).entries()) {
    assert.equal(levels.length, 25);
    assert.ok(
      levels.slice(0, -5).every((level, index) => level <= levels[index + 5]),
      `gap at sample ${i}`
    );
  }
});
