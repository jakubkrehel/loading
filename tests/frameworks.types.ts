import type { SPINNERS as ReactSpinners, SpinnerName } from "loading-dev";
import type { SPINNERS as AstroSpinners } from "loading-dev/astro";
import type { SPINNERS as SvelteSpinners } from "loading-dev/svelte";
import type { SPINNERS as VueSpinners } from "loading-dev/vue";
import type { ComponentProps } from "svelte";
import { expectTypeOf } from "vitest";
import type { PublicProps } from "vue";
import type { Bindings } from "../src/bindings";

expectTypeOf<Record<never, never>>().not.toExtend<Bindings["stroke"]>();
expectTypeOf<Record<never, never>>().not.toExtend<
  ReturnType<Bindings["spin"]>
>();
expectTypeOf<{ "data-ld-fill": string }>().not.toExtend<Bindings["mask"]>();

type Expected = {
  [S in SpinnerName]: Omit<
    Parameters<(typeof ReactSpinners)[S]>[0],
    "className"
  >;
};

type Vue = {
  [S in SpinnerName]: Omit<
    InstanceType<(typeof VueSpinners)[S]>["$props"],
    keyof PublicProps
  >;
};
type Astro = {
  [S in SpinnerName]: Omit<Parameters<(typeof AstroSpinners)[S]>[0], "class">;
};
type Svelte = {
  [S in SpinnerName]: Omit<ComponentProps<(typeof SvelteSpinners)[S]>, "class">;
};

expectTypeOf<Vue>().toEqualTypeOf<{
  [S in SpinnerName]: Readonly<Expected[S]>;
}>();
expectTypeOf<Astro>().toEqualTypeOf<Expected>();
expectTypeOf<Svelte>().toEqualTypeOf<Expected>();

interface Examples {
  arc: { cap: "round" | "flat"; easing: "linear" | "ease-in-out" | "stacked" };
  blocks: { sweep: "columns" | "diagonal" | "rows" };
  ripple: { direction: "in" | "out" };
  steps: { rows: "double" | "single" };
  wave: { origin: "bottom" | "center" };
}

expectTypeOf<Examples>().toExtend<Pick<Vue, keyof Examples>>();
expectTypeOf<Examples>().toExtend<Pick<Astro, keyof Examples>>();
expectTypeOf<Examples>().toExtend<Pick<Svelte, keyof Examples>>();
