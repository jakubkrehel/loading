import { SpinnerStyle, spinnerRoot, step } from "./frame";
import { animation, SIZE, STEP_VAR, stagger } from "./motion";
import type { SpinnerProps } from "./types";

export type WaveOrigin = "bottom" | "center";

export const DEFAULT_WAVE_ORIGIN: WaveOrigin = "center";

export interface WaveProps extends SpinnerProps {
  origin?: WaveOrigin;
}

const BARS = Array.from({ length: 5 }, (_, index) => index);

const css = `
.ld-wave {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ld-wave-bar {
  width: calc(${SIZE} * 0.12);
  height: 100%;
  background: currentColor;
  border-radius: 9999px;
  ${animation("wave", "ld-wave-rise", "ease-in-out")}
  animation-delay: ${stagger("wave", BARS.length)};
}

.ld-wave-bar-bottom {
  --ld-wave-inset: 70% 0 0;
  align-self: flex-end;
}

@keyframes ld-wave-rise {
  0%,
  100% {
    clip-path: inset(var(--ld-wave-inset, 35% 0) round 9999px);
  }
  50% {
    clip-path: inset(0 round 9999px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld-wave-bar {
    height: calc((0.4 + var(${STEP_VAR}) * 0.15) * 100%);
  }
}
`;

export function Wave({ origin = DEFAULT_WAVE_ORIGIN, ...rest }: WaveProps) {
  return (
    <>
      <SpinnerStyle name="wave">{css}</SpinnerStyle>
      <div {...spinnerRoot("wave", rest)}>
        {BARS.map((index) => (
          <div
            className={`ld-wave-bar ld-wave-bar-${origin}`}
            key={index}
            style={step(index)}
          />
        ))}
      </div>
    </>
  );
}
