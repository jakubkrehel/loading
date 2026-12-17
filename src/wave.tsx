import { SpinnerFrame, step } from "./frame";
import { animation, SIZE, STEP_VAR, stagger } from "./motion";
import type { SpinnerProps } from "./types";

export type WaveOrigin = "bottom" | "center";

export const DEFAULT_WAVE_ORIGIN: WaveOrigin = "center";

export interface WaveProps extends SpinnerProps {
  origin?: WaveOrigin;
}

const BARS = Array.from({ length: 5 }, (_, index) => index);

const css = `
.ld2-wave-drawing {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ld2-wave-bar {
  width: calc(${SIZE} * 0.12);
  height: 100%;
  background: currentColor;
  border-radius: 9999px;
  ${animation("wave", "ld2-wave-rise", "ease-in-out")}
  animation-delay: ${stagger("wave", BARS.length)};
}

.ld2-wave-bar-bottom {
  --ld-wave-inset: 70% 0 0;
  align-self: flex-end;
}

@keyframes ld2-wave-rise {
  0%,
  100% {
    clip-path: inset(var(--ld-wave-inset, 35% 0) round 9999px);
  }
  50% {
    clip-path: inset(0 round 9999px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-wave-bar {
    height: calc((0.4 + var(${STEP_VAR}) * 0.15) * 100%);
  }
}
`;

export function Wave({ origin = DEFAULT_WAVE_ORIGIN, ...rest }: WaveProps) {
  return (
    <SpinnerFrame css={css} name="wave" props={rest}>
      <span className="ld2-wave-drawing">
        {BARS.map((index) => (
          <span
            className={`ld2-wave-bar ld2-wave-bar-${origin}`}
            key={index}
            style={step(index)}
          />
        ))}
      </span>
    </SpinnerFrame>
  );
}
