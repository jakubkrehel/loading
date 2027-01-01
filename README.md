<a href="https://interfaces.dev/skills/better-motion?utm_source=loading.dev&utm_medium=referral&utm_campaign=interfaces-cta&utm_content=readme">
  <img
    width="320"
    height="168"
    alt="interfaces.dev"
    src="https://ho1jr3x2dcwdu3t5.public.blob.vercel-storage.com/og-readme.png"
  >
</a>

Read more in [Interfaces](https://interfaces.dev/skills/better-motion?utm_source=loading.dev&utm_medium=referral&utm_campaign=interfaces-cta&utm_content=readme), the first design engineering magazine.

# loading-dev

[![npm downloads](https://img.shields.io/npm/dt/loading-dev)](https://www.npmjs.com/package/loading-dev)

Beautiful loading indicators for React, Vue, Astro and Svelte.

```sh
npm install loading-dev
```

Use the import for your framework. Each indicator brings its own styles.

### React 19+

```tsx
import { Arc } from "loading-dev";

<Arc size={16} />;
```

### Vue 3.5+

```vue
<script setup>
import { Arc } from "loading-dev/vue";
</script>

<template>
  <Arc :size="16" />
</template>
```

### Astro 5+

```astro
---
import { Arc } from "loading-dev/astro";
---

<Arc size={16} />
```

Astro renders the indicator as HTML and CSS. No client directive is needed.

### Svelte 5.20+

```svelte
<script>
  import { Arc } from "loading-dev/svelte";
</script>

<Arc size={16} />
```

## Customization

All indicators support `size`, `color` and `duration`. Some also expose additional controls like `easing`, `cap` or spinner-specific props.

The library exposes `playState` and you can customize any indicator with your own styles.

Use `className` in React and `class` in Vue, Astro and Svelte. In Vue templates, bind numbers with `:` and write `play-state="paused"` to pause an indicator.

The spinners respect reduced motion out of the box. They’re hidden from screen readers, so put the loading message on the surrounding button or status region.

## Indicators

Docs and live previews are available at [loading.dev](https://loading.dev).

### Rings & Arcs

`Arc`, `Atom`, `Cascade`, `Comet`, `Dual`, `Orbit`, `Ring`, `Ripple`, `Snake`

### Dots

`BouncingDots`, `Braid`, `CircularDots`, `Eclipse`, `Hexad`, `Jam`, `Leap`, `LinearDots`, `Slide`, `Split`

### Grid

`Circuit`, `Counterturn`, `Diamond`, `Drizzle`, `Echo`, `Flare`, `Loom`, `Meter`, `Ribbon`, `Slalom`, `Sweep`

### Pixels

`Beacon`, `Bloom`, `Cipher`, `Glyph`, `Hourglass`, `Knot`, `Lenticular`, `Lissajous`, `Lockstep`, `Offset`, `Pinwheel`, `Portal`, `Stencil`, `Tide`, `Umbra`, `Vault`, `Vortex`

### Radial

`Classic`, `ClassicV2`, `Clock`, `Compass`, `Loading`, `Pulse`, `Radar`

### Shapes

`Blocks`, `Chevrons`, `Fill`, `Flip`, `Gather`, `Halves`, `Loop`, `Morph`, `Phases`, `Scan`, `Steps`, `Swirl`, `Trace`, `Wave`

## License

MIT
