import type { CSSProperties, ReactNode } from "react";
import {
  DEFAULT_SIZE,
  DURATION_VAR,
  PLAY_STATE_VAR,
  SIZE,
  SIZE_VAR,
  type SpinnerName,
  STEP_VAR,
} from "./motion";
import { motionOffsetY, opticalScale } from "./optical";
import type { SpinnerProps } from "./types";

export function SpinnerFrame({
  children,
  css,
  name,
  props,
}: {
  children: ReactNode;
  css: string;
  name: SpinnerName;
  props: SpinnerProps;
}) {
  const offset = motionOffsetY(name);
  return (
    <>
      <style href={`ld-${name}`} precedence="loading-dev">
        {`
.ld-${name} {
  --ld-drawing-size: calc(${SIZE} * ${opticalScale(name)});
  display: inline-flex;
  flex: none;
  overflow: clip;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  width: ${SIZE};
  height: ${SIZE};
}
.ld-${name}-drawing {
  ${SIZE_VAR}: var(--ld-drawing-size);
  flex: none;
  width: ${SIZE};
  height: ${SIZE};
  ${offset ? `translate: 0 ${offset * 100}%;` : ""}
}
${css}
@media (prefers-reduced-motion: reduce) {
  ${offset ? `.ld-${name}-drawing { translate: none; }` : ""}
  .ld-${name},
  .ld-${name} * {
    animation: none;
  }
}
`}
      </style>
      <span {...spinnerRoot(name, props)}>{children}</span>
    </>
  );
}

export function cssVars(
  vars: CSSProperties & Record<`--ld-${string}`, number | string>
): CSSProperties {
  return vars;
}

export function step(index: number): CSSProperties {
  return cssVars({ [STEP_VAR]: index });
}

function spinnerRoot(
  name: SpinnerName,
  { className, color, duration, playState, size = DEFAULT_SIZE }: SpinnerProps
) {
  return {
    "aria-hidden": true,
    className: [`ld-${name}`, className].filter(Boolean).join(" "),
    style: cssVars({
      [SIZE_VAR]: `${size}px`,
      ...(color === undefined ? null : { color }),
      ...(duration === undefined ? null : { [DURATION_VAR]: `${duration}ms` }),
      ...(playState === undefined ? null : { [PLAY_STATE_VAR]: playState }),
    }),
  };
}
