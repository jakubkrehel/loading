import { SpinnerFrame, step } from "./frame";
import { BLOCKS } from "./geometry";
import { animation, SIZE, stagger } from "./motion";
import type { SpinnerProps } from "./types";

export type BlocksSweep = "columns" | "diagonal" | "rows";

export const DEFAULT_BLOCKS_SWEEP: BlocksSweep = "diagonal";

export interface BlocksProps extends SpinnerProps {
  sweep?: BlocksSweep;
}

const SIDE = BLOCKS.side;

interface Cell {
  col: number;
  row: number;
}

const CELLS: Cell[] = Array.from({ length: SIDE * SIDE }, (_, index) => ({
  col: index % SIDE,
  row: Math.floor(index / SIDE),
}));

const SWEEPS: Record<
  BlocksSweep,
  { count: number; place: (cell: Cell) => number }
> = {
  columns: { count: SIDE, place: ({ col }) => col },
  diagonal: { count: SIDE * 2 - 1, place: ({ col, row }) => row + col },
  rows: { count: SIDE, place: ({ row }) => row },
};

const css = `
.ld2-blocks-drawing {
  display: grid;
  grid-template-columns: repeat(${SIDE}, 1fr);
  grid-template-rows: repeat(${SIDE}, 1fr);
  gap: calc(${SIZE} * ${BLOCKS.gap});
}

.ld2-blocks-cell {
  background: currentColor;
  border-radius: calc(${SIZE} * ${BLOCKS.radius});
  ${animation("blocks", "ld2-blocks-sweep", "ease-in-out")}
}
${Object.entries(SWEEPS)
  .map(
    ([sweep, { count }]) => `
.ld2-blocks-cell-${sweep} {
  animation-delay: ${stagger("blocks", count)};
}
`
  )
  .join("")}
@keyframes ld2-blocks-sweep {
  0%,
  70%,
  100% {
    transform: scale(1);
  }
  35% {
    transform: scale(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-blocks-cell {
    transform: scale(0.8);
  }
}
`;

export function Blocks({ sweep = DEFAULT_BLOCKS_SWEEP, ...rest }: BlocksProps) {
  const { place } = SWEEPS[sweep];
  return (
    <SpinnerFrame css={css} name="blocks" props={rest}>
      <span className="ld2-blocks-drawing">
        {CELLS.map((cell) => (
          <span
            className={`ld2-blocks-cell ld2-blocks-cell-${sweep}`}
            key={`${cell.col}-${cell.row}`}
            style={step(place(cell))}
          />
        ))}
      </span>
    </SpinnerFrame>
  );
}
