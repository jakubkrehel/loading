import type { matrixGrid } from "./geometry";
import { animation, beatDelay, SIZE, type SpinnerName } from "./motion";

type MatrixGrid = ReturnType<typeof matrixGrid>;

export interface PixelMask {
  count: number;
  data: string;
  grid?: MatrixGrid;
  side: number;
}

function matrixTexture({ cells, pitch, side }: MatrixGrid) {
  const dots = pitch - 1;
  const stops = Array.from({ length: dots }, (_, i) => {
    const start = `var(--ld-pad) + ${i} * var(--ld-track)`;
    return `transparent calc(${start}), black 0 calc(${start} + var(--ld-dot)), transparent 0`;
  });
  return `--ld-block: clamp(
      var(--ld-unit),
      round(nearest, ${SIZE} * ${pitch} / ${side}, var(--ld-unit)),
      round(down, (var(--ld-limit) + var(--ld-unit)) / ${cells}, var(--ld-unit))
    );
    --ld-edge: calc(var(--ld-block) * ${cells});
    --ld-pixel: round(nearest, var(--ld-block) / ${pitch}, var(--ld-unit));
    --ld-compact: calc((var(--ld-block) - var(--ld-pixel)) / ${dots});
    --ld-texture: calc(3 * var(--ld-unit));
    --ld-track: calc(
      min(var(--ld-compact), var(--ld-texture)) +
      max(0px, var(--ld-pixel) - var(--ld-texture))
    );
    --ld-gap: round(down, var(--ld-block) / ${pitch * 3}, var(--ld-unit));
    --ld-dot: calc(var(--ld-track) - var(--ld-gap));
    --ld-pad: round(down, (var(--ld-block) - ${dots} * var(--ld-track) + var(--ld-gap)) / 2, var(--ld-unit));
    --ld-stops: ${stops.join(", ")};`;
}

function pixelTexture(side: number) {
  return `--ld-edge: calc(round(down, ${SIZE}, 2px) + 1px);
    --ld-track: calc(var(--ld-frame) / ${side});
    --ld-gap: round(down, var(--ld-track) / 3, var(--ld-unit));
    --ld-dot: max(
      var(--ld-track) - 2 * var(--ld-gap),
      round(down, var(--ld-track) - var(--ld-gap), var(--ld-unit))
    );
    --ld-pad: round(down, (var(--ld-track) - var(--ld-dot)) / 2, var(--ld-unit));
    --ld-stops: transparent 0 var(--ld-pad), black 0 calc(var(--ld-pad) + var(--ld-dot)), transparent 0 var(--ld-track);`;
}

export function pixelCss(
  name: SpinnerName,
  { count, side, data, grid }: PixelMask
) {
  const gradient = grid ? "linear-gradient" : "repeating-linear-gradient";
  const block = grid ? `${100 / side}%` : "100%";
  return `
.ld2-${name} {
  --ld-limit: ${SIZE};
}
.ld2-${name}-drawing {
  --ld-edge: ${SIZE};
  --ld-frame: min(var(--ld-limit), var(--ld-edge));
  --ld-unit: 1px;
  --ld-block: ${block};
  --ld-stops: black 0 ${grid ? 100 - 100 / grid.pitch : 100}%, transparent 0;
  mask: ${gradient}(90deg, var(--ld-stops)), ${gradient}(var(--ld-stops));
  mask-size: var(--ld-block) var(--ld-block);
  mask-composite: intersect;
  overflow: hidden;
  width: var(--ld-frame);
  height: var(--ld-frame);
}
@media (min-resolution: 2dppx) {
  .ld2-${name}-drawing { --ld-unit: 0.5px; }
}
@media (min-resolution: 3dppx) {
  .ld2-${name}-drawing { --ld-unit: calc(1px / 3); }
}
@supports (width: round(nearest, 1px, 1px)) {
  .ld2-${name}-drawing {
    ${grid ? matrixTexture(grid) : pixelTexture(side)}
  }
}
.ld2-${name}-drawing > * {
  display: block;
  background: currentColor;
  forced-color-adjust: preserve-parent-color;
  height: 100%;
  image-rendering: pixelated;
  mask: url("data:image/png;base64,${data}") 0 0 no-repeat;
  mask-size: var(--ld-frame) calc(var(--ld-frame) * ${count});
  ${animation(name, `ld2-${name}-advance`, `steps(${count}, jump-none)`)}
  animation-delay: ${beatDelay()};
}
@keyframes ld2-${name}-advance {
  to { mask-position: 0 calc(${1 - count} * var(--ld-frame)); }
}
`;
}
