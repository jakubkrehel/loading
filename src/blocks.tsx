import { type Bindings, variantClass } from "./bindings";
import { blockStep, CELLS, SWEEPS } from "./block-layout";
import { SpinnerFrame, step } from "./frame";
import { BLOCKS } from "./geometry";
import { animation, SIZE, stagger } from "./motion";
import { type BlocksSweep, DEFAULT_BLOCKS_SWEEP } from "./options";
import type { SpinnerProps } from "./types";

export interface BlocksProps extends SpinnerProps {
  sweep?: BlocksSweep;
}

const SIDE = BLOCKS.side;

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

export function artwork({ variant, block }: Bindings<"variant" | "block">) {
  return (
    <span className="ld2-blocks-drawing">
      {CELLS.map((_, index) => (
        <span
          key={index}
          {...variant("ld2-blocks-cell", "sweep")}
          {...block(index)}
        />
      ))}
    </span>
  );
}

export function Blocks({ sweep = DEFAULT_BLOCKS_SWEEP, ...rest }: BlocksProps) {
  return (
    <SpinnerFrame css={css} name="blocks" props={rest}>
      {artwork({
        variant: (base) => ({ className: variantClass(base, sweep) }),
        block: (index) => ({ style: step(blockStep(index, sweep)) }),
      })}
    </SpinnerFrame>
  );
}
