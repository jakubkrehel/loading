import { BLOCKS } from "./geometry";
import { type BlocksSweep, DEFAULT_BLOCKS_SWEEP } from "./options";

const SIDE = BLOCKS.side;
export interface Cell {
  col: number;
  row: number;
}

export const CELLS: Cell[] = Array.from(
  { length: SIDE * SIDE },
  (_, index) => ({
    col: index % SIDE,
    row: Math.floor(index / SIDE),
  })
);

export const SWEEPS: Record<
  BlocksSweep,
  { count: number; place: (cell: Cell) => number }
> = {
  columns: { count: SIDE, place: ({ col }) => col },
  diagonal: { count: SIDE * 2 - 1, place: ({ col, row }) => row + col },
  rows: { count: SIDE, place: ({ row }) => row },
};

export function blockStep(
  index: number,
  sweep: BlocksSweep = DEFAULT_BLOCKS_SWEEP
) {
  return SWEEPS[sweep].place(CELLS[index]);
}
