import { type CSSProperties, cache, type ReactNode } from "react";
import { motionOffsetY, opticalScale } from "./geometry";
import { SIZE, SIZE_VAR, type SpinnerName, STEP_VAR } from "./motion";
import { type PixelMask, pixelCss } from "./pixels";
import { ensureDisplay } from "./placement";
import type { SquarePattern } from "./squares";
import { spinnerStyle } from "./style";
import type { SpinnerProps } from "./types";

export interface SpinnerDrawing<Args extends unknown[] = []> {
  artwork: (...args: Args) => ReactNode;
  css: string;
  name: SpinnerName;
}

function drawingClass(name: SpinnerName) {
  return `ld2-${name}-drawing`;
}

export function frameCss(
  name: SpinnerName,
  css: string,
  includeDisplay = true
) {
  const offset = motionOffsetY(name);
  const display = includeDisplay
    ? `@layer base {
  :where(.ld2-${name}) { display: inline-flex; }
}`
    : "";
  return `
${display}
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
.${drawingClass(name)} {
  ${SIZE_VAR}: var(--ld-drawing-size);
  flex: none;
  width: ${SIZE};
  height: ${SIZE};
  ${offset ? `translate: 0 ${offset * 100}%;` : ""}
}
${css}
@media (prefers-reduced-motion: reduce) {
  ${offset ? `.${drawingClass(name)} { translate: none; }` : ""}
  .ld2-${name},
  .ld2-${name} * {
    animation: none;
  }
}
`;
}

function spinnerStyles(name: SpinnerName, css: string, inlineDisplay: boolean) {
  return (
    <style href={`ld2-${name}`} precedence="loading-dev">
      {frameCss(name, css, inlineDisplay)}
    </style>
  );
}

const renderStyles =
  typeof window === "undefined" ? cache(spinnerStyles) : spinnerStyles;

function spinnerArtwork<Args extends unknown[]>(
  artwork: (...args: Args) => ReactNode,
  ...args: Args
) {
  return artwork(...args);
}

const renderStaticArtwork =
  typeof window === "undefined" ? cache(spinnerArtwork) : null;

export function renderSpinner<Args extends unknown[]>(
  { artwork, name, css }: SpinnerDrawing<Args>,
  props: SpinnerProps,
  ...args: Args
) {
  const inlineDisplay = typeof CSSLayerBlockRule === "undefined";
  return (
    <>
      {renderStyles(name, css, inlineDisplay)}
      <span
        {...spinnerRoot(name, props)}
        ref={inlineDisplay ? undefined : ensureDisplay}
      >
        {renderStaticArtwork && args.length === 0
          ? renderStaticArtwork(artwork, ...args)
          : artwork(...args)}
      </span>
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

function spinnerRoot(name: SpinnerName, props: SpinnerProps) {
  return {
    "aria-hidden": true,
    className: [`ld2-${name}`, props.className].filter(Boolean).join(" "),
    style: cssVars(spinnerStyle(props)),
  };
}

export function pixelDrawing(
  name: SpinnerName,
  mask: PixelMask
): SpinnerDrawing {
  return {
    name,
    css: pixelCss(name, mask),
    artwork() {
      return (
        <span className={drawingClass(name)}>
          <span />
        </span>
      );
    },
  };
}

export function squareDrawing({
  css,
  name,
  rows,
}: SquarePattern): SpinnerDrawing {
  return {
    name,
    css,
    artwork() {
      return (
        <span className={drawingClass(name)}>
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
      );
    },
  };
}
