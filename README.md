<a href="https://interfaces.dev/?utm_source=loading.dev">
  <img
    width="320"
    height="168"
    alt="interfaces.dev"
    src="https://ho1jr3x2dcwdu3t5.public.blob.vercel-storage.com/og-readme.png"
  >
</a>

Read more in [Interfaces](https://interfaces.dev/?utm_source=loading.dev), the first design engineering magazine.

# loading-dev

[![npm downloads](https://img.shields.io/npm/dt/loading-dev)](https://www.npmjs.com/package/loading-dev)

Beautiful loading indicators for React.

```sh
npm install loading-dev
```

```tsx
import { Arc } from "loading-dev";

<Arc size={16} />;
```

All indicators support `size`, `color` and `duration`. Some also expose additional controls like `easing`, `cap` or spinner-specific props.

The library exposes `playState` and you can customize any indicator with your own styles.

The spinners respect reduced motion out of the box and require React 19 or later.

Current list of indicators:

`Arc`, `Atom`, `Beacon`, `Blocks`, `Bloom`, `BouncingDots`, `Braid`, `Cascade`, `Chevrons`, `Cipher`, `Circuit`, `CircularDots`, `Clasp`, `Classic`, `ClassicV2`, `Clock`, `Comet`, `Compass`, `Counterturn`, `Diamond`, `Drizzle`, `Dual`, `Echo`, `Eclipse`, `Fill`, `Flare`, `Flip`, `Fold`, `Gather`, `Glint`, `Glyph`, `Halves`, `Hexad`, `Hourglass`, `Jam`, `Knot`, `Leap`, `Lenticular`, `LinearDots`, `Lissajous`, `Loading`, `Lockstep`, `Loom`, `Loop`, `Meter`, `Morph`, `Offset`, `Orbit`, `Phases`, `Pinwheel`, `Pivot`, `Portal`, `Pulse`, `Quilt`, `Radar`, `Ribbon`, `Ring`, `Ripple`, `Scan`, `Shutter`, `Slalom`, `Slide`, `Snake`, `Spiral`, `Split`, `Stack`, `Stencil`, `Steps`, `Swirl`, `Tide`, `Trace`, `Turn`, `Umbra`, `Vault`, `Vortex`, `Wave`, `Zipper`.

Docs and live previews are available at [loading.dev](https://loading.dev).

## License

MIT
