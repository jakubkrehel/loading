import { type Cap, DEFAULT_CAP } from "./options";

export type { CapProps } from "./options";

export function linecap(cap: Cap = DEFAULT_CAP): "butt" | "round" {
  return cap === "flat" ? "butt" : "round";
}
