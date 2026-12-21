import type { SPINNER_OPTIONS, SpinnerName } from "loading-dev";
import type { Framework } from "../frameworks";

interface SpeedRange {
  max: number;
  min: number;
}

export interface SpinnerItem<S extends SpinnerName = SpinnerName> {
  description: string;
  href: string;
  isNew?: boolean;
  name: string;
  options?: (typeof SPINNER_OPTIONS)[S];
  slug: S;
  speed: SpeedRange;
}

export function spinnerHref(slug: string): string {
  return `/spinners/${slug}`;
}

export function markdownHref(
  slug: string,
  framework: Framework = "react"
): string {
  const path = `${spinnerHref(slug)}/markdown`;
  return framework === "react" ? path : `${path}/${framework}`;
}
