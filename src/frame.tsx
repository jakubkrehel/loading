import type { CSSProperties, ReactNode } from "react";
import { motionOffsetY, opticalScale } from "./geometry";
import {
  DEFAULT_SIZE,
  DURATION_VAR,
  PLAY_STATE_VAR,
  SIZE,
  SIZE_VAR,
  type SpinnerName,
  STEP_VAR,
} from "./motion";
import { type PixelMask, pixelCss } from "./pixels";
import { squareGridCss } from "./squares";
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
      <style href={`ld2-${name}`} precedence="loading-dev">
        {`
@layer base {
  :where(.ld2-${name}) { display: inline-flex; }
}
.ld2-${name} {
  --ld-drawing-size: calc(${SIZE} * ${opticalScale(name)});
  flex: none;
  overflow: clip;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  width: ${SIZE};
  height: ${SIZE};
}
.ld2-${name}-drawing {
  ${SIZE_VAR}: var(--ld-drawing-size);
  flex: none;
  width: ${SIZE};
  height: ${SIZE};
  ${offset ? `translate: 0 ${offset * 100}%;` : ""}
}
${css}
@media (prefers-reduced-motion: reduce) {
  ${offset ? `.ld2-${name}-drawing { translate: none; }` : ""}
  .ld2-${name},
  .ld2-${name} * {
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
    className: [`ld2-${name}`, className].filter(Boolean).join(" "),
    style: cssVars({
      [SIZE_VAR]: `${size}px`,
      ...(color === undefined ? null : { color }),
      ...(duration === undefined ? null : { [DURATION_VAR]: `${duration}ms` }),
      ...(playState === undefined ? null : { [PLAY_STATE_VAR]: playState }),
    }),
  };
}

export function PixelSpinner({
  mask,
  name,
  props,
}: {
  mask: PixelMask;
  name: SpinnerName;
  props: SpinnerProps;
}) {
  return (
    <SpinnerFrame css={pixelCss(name, mask)} name={name} props={props}>
      <span className={`ld2-${name}-drawing`}>
        <span />
      </span>
    </SpinnerFrame>
  );
}

type SquareBeat = number | "fixed" | null;

export function SquareSpinner({
  css,
  name,
  props,
  rows,
}: {
  css: string;
  name: SpinnerName;
  props: SpinnerProps;
  rows: readonly (readonly SquareBeat[])[];
}) {
  const grid = squareGridCss(name, rows.length);
  return (
    <SpinnerFrame css={grid + css} name={name} props={props}>
      <span className={`ld2-${name}-drawing`}>
        {rows.map((row, y) =>
          row.map((beat, x) =>
            beat === null ? null : (
              <span
                className={beat === "fixed" ? undefined : `ld2-${name}-cell`}
                key={`${x}-${y}`}
                style={{
                  gridArea: `${y + 1} / ${x + 1}`,
                  ...(beat === "fixed" ? null : step(beat)),
                }}
              />
            )
          )
        )}
      </span>
    </SpinnerFrame>
  );
}
