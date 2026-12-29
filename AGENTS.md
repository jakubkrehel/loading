# AGENTS.md

To add a spinner or an option, copy the nearest existing one, run `pnpm test`, `pnpm check` and `pnpm typecheck` and follow the failures. What follows is what those checks don't catch.

- Change only what was named. If a fix needs an adjacent file, a helper, a dependency or a piece of copy, say so and stop. Never rewrite or delete authored content as a side effect.
- A passing check is not a working feature. For a visual or runtime change, report what you saw running and what you never saw as two separate things. Look with `agent-browser --session loading` at 390 and 1280 wide.
- Skip builds and checks after a styling tweak, a spinner tweak or a copy edit. Run them when a change is broad or touches config, types, the motion contract or the package exports.
- `pnpm test` never opens a browser. When you add a spinner or change the motion contract, run `pnpm test:browser` too.
- In prose, keep the author's voice and certainty. Add no qualifiers and no caveats.
- Reach for the platform primitive before a custom hook or abstraction.
- Check `~/Developer/jakub.kr` and `~/Developer/interfaces` for an existing pattern before adding web UI.
- If a decision is needed, ask it in the first line. Otherwise end on the result.
- Commit titles are `type(scope): summary`, under 60 characters, with the scope `web`, `spinners` or `loading`. One change per title. Name the outcome, not the diff, without filler verbs like `enhance` or a trailing "for better" clause. A pull request description is plain prose or nothing.
- Each group in `apps/web/src/lib/catalog/index.ts` is alphabetical.
- `examples/consumer` is typed against the published version in its own lockfile and can't list a new spinner before the release. That release's `verify-consumer` job fails after a good publish. Then add the spinner to `app/page.tsx` and bump the lockfile.
- To release, bump `version` in the root `package.json` and run `gh release create vX.Y.Z --generate-notes`. That publishes to npm.
