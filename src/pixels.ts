import {
  animation,
  SIZE,
  type SpinnerName,
  STEP_BOUNDARY_EPSILON,
} from "./motion";

export interface PixelMask {
  count: number;
  data: string;
  side: number;
}

export function pixelCss(name: SpinnerName, { count, side, data }: PixelMask) {
  return `
.ld2-${name}-drawing {
  --ld-edge: ${SIZE};
  overflow: hidden;
}
@supports (width: round(nearest, 1px, 1px)) {
  .ld2-${name}-drawing {
    --ld-edge: round(nearest, ${SIZE}, 1px);
    width: var(--ld-edge);
    height: var(--ld-edge);
    max-width: 100%;
    max-height: 100%;
  }
}
.ld2-${name}-drawing {
  --ld-pitch: max(1px, var(--ld-edge) / ${side});
  --ld-gap: clamp(0px, calc((var(--ld-pitch) - 1px) / 2), calc(var(--ld-pitch) / 4));
  --ld-dot: black calc(100% - var(--ld-gap)), transparent 0;
  mask: linear-gradient(90deg, var(--ld-dot)), linear-gradient(var(--ld-dot));
  mask-size: var(--ld-pitch) var(--ld-pitch);
  mask-position: calc(var(--ld-gap) / 2) calc(var(--ld-gap) / 2);
  mask-composite: intersect;
}
.ld2-${name}-drawing > * {
  display: block;
  background: currentColor;
  height: 100%;
  image-rendering: pixelated;
  mask: url("data:image/png;base64,${data}") 0 0 / 100% ${count * 100}% no-repeat;
  ${animation(name, `ld2-${name}-advance`, `steps(${count}, jump-none)`)}
  animation-delay: -${STEP_BOUNDARY_EPSILON};
}
@keyframes ld2-${name}-advance {
  to { mask-position: 0 100%; }
}
`;
}
