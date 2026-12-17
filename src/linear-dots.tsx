import { SpinnerFrame, step } from "./frame";
import { animation, SIZE, stagger } from "./motion";
import type { SpinnerProps } from "./types";

const DOTS = Array.from({ length: 3 }, (_, index) => index);

const css = `
.ld-linear-dots-drawing {
  display: flex;
  align-items: center;
  gap: calc(${SIZE} / 8);
  width: auto;
}

.ld-linear-dots-dot {
  width: calc(${SIZE} / 4);
  height: calc(${SIZE} / 4);
  background: currentColor;
  border-radius: 9999px;
  ${animation("linear-dots", "ld-linear-dots-fade", "linear")}
  animation-delay: ${stagger("linear-dots", DOTS.length)};
}

@keyframes ld-linear-dots-fade {
  0% {
    opacity: 1;
  }
  66.67% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld-linear-dots-dot {
    opacity: 0.75;
  }
}
`;

export function LinearDots(props: SpinnerProps) {
  return (
    <SpinnerFrame css={css} name="linear-dots" props={props}>
      <div className="ld-linear-dots-drawing">
        {DOTS.map((dot) => (
          <div className="ld-linear-dots-dot" key={dot} style={step(dot)} />
        ))}
      </div>
    </SpinnerFrame>
  );
}
