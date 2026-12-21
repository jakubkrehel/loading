import type { Bindings } from "./bindings";
import { type CapProps, linecap } from "./cap";
import { SpinnerFrame, step } from "./frame";
import { CASCADE } from "./geometry";
import { animation, stagger } from "./motion";
import type { SpinnerProps } from "./types";

export interface CascadeProps extends SpinnerProps, CapProps {}

const SLOTS = 24;

const css = `
.ld2-cascade-arc {
  transform-origin: center;
  ${animation("cascade", "ld2-cascade-turn", "cubic-bezier(0.68, -0.75, 0.265, 1.75)")}
  animation-delay: ${stagger("cascade", SLOTS)};
}

@keyframes ld2-cascade-turn {
  to {
    transform: rotate(360deg);
  }
}
`;

export function artwork({ stroke }: Bindings<"stroke">) {
  return (
    <svg
      className="ld2-cascade-drawing"
      fill="none"
      role="presentation"
      stroke="currentColor"
      {...stroke}
      strokeWidth={CASCADE.stroke}
      viewBox="0 0 24 24"
    >
      {CASCADE.radii.map((r, index) => (
        <circle
          className="ld2-cascade-arc"
          cx="12"
          cy="12"
          key={r}
          pathLength={4}
          r={r}
          strokeDasharray="1 3"
          style={step(index)}
        />
      ))}
    </svg>
  );
}

export function Cascade({ cap, ...rest }: CascadeProps) {
  return (
    <SpinnerFrame css={css} name="cascade" props={rest}>
      {artwork({ stroke: { strokeLinecap: linecap(cap) } })}
    </SpinnerFrame>
  );
}
