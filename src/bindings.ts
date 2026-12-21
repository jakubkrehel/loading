import type { CSSProperties } from "react";
import type { linecap } from "./cap";
import { spinClass } from "./easing";
import type { SpinnerName } from "./motion";
import type { Easing } from "./options";

export type Marker<A extends string> = Record<`data-ld-${A}`, string>;
type Class = { className: string } | Marker<"class">;

interface Attributes {
  block: (index: number) => { style: CSSProperties } | Marker<"style">;
  fill: { fill: string } | Marker<"fill">;
  id: { id: string } | Marker<"id">;
  mask: { mask: string } | Marker<"mask">;
  spin: (prefix?: string) => Class;
  stroke:
    | { strokeLinecap: ReturnType<typeof linecap> }
    | Marker<"stroke-linecap">;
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
