import type { CSSProperties } from "react";
import type { linecap } from "./cap";
import { spinClass } from "./easing";
import type { SpinnerName } from "./motion";
import type { Easing } from "./options";

type TemplateMarker = Record<`data-ld-${string}`, string>;
type Bound<T> = T | TemplateMarker;
type Class = Bound<{ className: string }>;

interface Attributes {
  block: (index: number) => Bound<{ style: CSSProperties }>;
  fill: Bound<{ fill: string }>;
  id: Bound<{ id: string }>;
  mask: Bound<{ mask: string }>;
  spin: (prefix?: string) => Class;
  stroke: Bound<{ strokeLinecap: ReturnType<typeof linecap> }>;
  variant: (base: string, prop: "direction" | "origin" | "sweep") => Class;
}

export type Bindings<K extends keyof Attributes = keyof Attributes> = Pick<
  Attributes,
  K
>;

export function rotation(name: SpinnerName, easing?: Easing) {
  return (prefix?: string) => ({ className: spinClass(name, easing, prefix) });
}

export function variantClass(base: string, value: string) {
  return `${base} ${base}-${value}`;
}
