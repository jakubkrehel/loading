import type { SpinnerName, SpinnerOption } from "loading-dev";
import type { Framework } from "../frameworks";

interface SpeedRange {
  max: number;
  min: number;
}

interface Option {
  defaultValue: SpinnerOption["values"][0];
  label: string;
  prop: SpinnerOption["prop"];
  values: { label: string; value: SpinnerOption["values"][number] }[];
}

export interface SpinnerItem {
  description: string;
  href: string;
  isNew?: boolean;
  name: string;
  options?: readonly Option[];
  slug: SpinnerName;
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
