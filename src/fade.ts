import { animation, beatDelay, type SpinnerName, stagger } from "./motion";

export function fadeCss(
  name: SpinnerName,
  element: string,
  count: number,
  { dim, rest }: { dim: number; rest: number }
): string {
  return `
.ld2-${name}-${element} {
  ${animation(name, `ld2-${name}-fade`, "linear")}
  animation-delay: ${beatDelay(stagger(name, count))};
}

@keyframes ld2-${name}-fade {
  from {
    opacity: 1;
  }
  to {
    opacity: ${dim};
  }
}

@media (prefers-reduced-motion: reduce) {
  .ld2-${name}-${element} {
    opacity: ${rest};
  }
}
`;
}
