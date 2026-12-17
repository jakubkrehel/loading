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

`Arc`, `Atom`, `Beacon`, `Blocks`, `Bloom`, `BouncingDots`, `Braid`, `Cascade`, `Chevrons`, `Cipher`, `CircularDots`, `Classic`, `ClassicV2`, `Clock`, `Comet`, `Compass`, `Dual`, `Eclipse`, `Fill`, `Flip`, `Gather`, `Glyph`, `Halves`, `Hexad`, `Hourglass`, `Jam`, `Knot`, `Leap`, `Lenticular`, `LinearDots`, `Lissajous`, `Loading`, `Lockstep`, `Loop`, `Morph`, `Offset`, `Orbit`, `Phases`, `Pinwheel`, `Portal`, `Pulse`, `Radar`, `Ring`, `Ripple`, `Scan`, `Slide`, `Snake`, `Split`, `Stencil`, `Steps`, `Swirl`, `Tide`, `Trace`, `Umbra`, `Vault`, `Vortex`, `Wave`.

Docs and live previews are available at [loading.dev](https://loading.dev).

## License

MIT
