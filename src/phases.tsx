import { useId } from "react";
import type { Bindings } from "./bindings";
import { renderSpinner } from "./frame";
import { animation, duration } from "./motion";
import type { SpinnerProps } from "./types";

const RADIUS = 10;

const BLEED = 0.25;

const CLEAR = 2 * (RADIUS + BLEED);

const css = `
.ld2-phases-shade {
  ${animation("phases", "ld2-phases-wax", "ease-out")}
  animation-delay: calc(${duration("phases")} / -2);
}

@keyframes ld2-phases-wax {
  from {
    transform: translateX(${CLEAR}px);
  }
  50% {
    transform: translateX(0);
    animation-timing-function: ease-in;
  }
  to {
    transform: translateX(${-CLEAR}px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-phases-shade {
    transform: translateX(${-RADIUS}px);
  }
}
`;

function artwork({ id, mask }: Bindings<"id" | "mask">) {
  return (
    <svg
      className="ld2-phases-drawing"
      fill="currentColor"
      role="presentation"
      viewBox="0 0 24 24"
    >
      <defs>
        <mask {...id}>
          <circle cx="12" cy="12" fill="white" r={RADIUS} />
          <circle
            className="ld2-phases-shade"
            cx="12"
            cy="12"
            fill="black"
            r={RADIUS + BLEED}
          />
        </mask>
      </defs>
      <circle cx="12" cy="12" opacity="0.2" r={RADIUS} />
      <circle cx="12" cy="12" {...mask} r={RADIUS} />
    </svg>
  );
}

export const drawing = { name: "phases", css, artwork } as const;

export function Phases(props: SpinnerProps) {
  const shade = useId();

  return renderSpinner(drawing, props, {
    id: { id: shade },
    mask: { mask: `url(#${shade})` },
  });
}
