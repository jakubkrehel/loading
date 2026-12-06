# AGENTS.md

Guidance for coding agents in this repository. `CLAUDE.md` imports it. `apps/web/AGENTS.md` and `examples/consumer/AGENTS.md` belong to `next dev`; leave them alone.

## Working agreement

Behavioural rules, not code conventions. They come from recurring corrections in this repository's sessions — treat them as project rules.

- **Change only what was named.** If a fix needs an adjacent file, helper, dependency or piece of copy, say so and stop. Removing the last usage of a dependency is not permission to uninstall it. Never delete or rewrite authored content — spinner prose, comments — as a side effect of another task.
- **A passing check is not a working feature.** `pnpm lint` proves the code compiles; it says nothing about how a spinner actually looks or moves. For any visual or runtime change, state what was verified and what was never seen running as two separate things. If it wasn't looked at, the word is "unverified" — a green check does not stand in for it, and never run a check just so there is something green to report.
- **Look before you report.** For a visual change, open the page with `agent-browser` against the running dev server and screenshot it at 390 and 1280 wide. Pass `--session loading` so parallel agents don't share a browser.
- **Don't run builds or checks on routine changes.** A styling tweak, a spinner tweak, an MDX copy edit does not need `pnpm build` or `pnpm lint` afterwards. They cost more time than they save, and the dev server and editor surface the same errors sooner. Make the change and say what you changed. `pnpm build` is the worst offender — it builds every workspace package. Run a check only when the change is broad, touches config, types, the motion contract or the package exports, or when asked — and say in one line what it is for before starting it. Never narrate a step you are about to take instead of taking it.
- **End on the result.** No "want me to…", "say the word", "happy to…". If a decision is genuinely needed, ask it in the first line, not the last. A caveat earns its place only when it changes what to do next.
- **Edit prose, don't hedge it.** In `apps/web/src/content/spinners/*.mdx` and `README` copy, preserve the author's voice and level of certainty. No added qualifiers, no both-sides caveats, no new "never" absolutes.
- **Answer at the altitude of the question.** Reach for the platform primitive — a Tailwind media query over a custom hook, CSS over JS. The general solution is for after the specific one has been shown to fail.
- **Write commit and PR titles like a person.** `type(scope): short summary`, under ~60 characters — this repo scopes by package (`web`, `spinners`, `loading`), as in `fix(web): drop the theme background from the live snippet` and `refactor(spinners): unify spinner catalog and customization logic`. No trailing "for improved / for better / for consistency" clause. One change per title; if it needs an "and", it is two commits. Name the outcome, don't restate the diff, and avoid the filler verbs `enhance`, `streamline`, `standardize`, `optimize`.
- **PR descriptions are plain prose or nothing.** A few sentences on what changed and why; a `## heading` only when there is a real bug or decision to explain. Never a bulleted dump of the commit subjects. Most changes here need no body at all — leave it empty rather than padding it.

## Repository

- The root is the published package `loading-dev` (`src/`, `tests/`). `apps/web` is the showcase and tracks local source. `examples/consumer` installs the published package from npm to validate a release, so nothing unreleased goes into it.
- The conventions are checks, not prose: `pnpm test` holds the motion contract, the shared helpers, the registry and the content layout; `pnpm check` holds Oxlint, Biome and the design system rules; `pnpm typecheck` holds the registry, the motion defaults and the catalog together. To add a spinner or an option, copy the nearest existing one, then run all three and follow the failures.
- What makes a spinner distinct goes in its `description` in `CATALOG` (`apps/web/src/lib/catalog/index.ts`). The catalog's order is the display order everywhere.
- Web UI follows the patterns in `~/Developer/jakub.kr` and `~/Developer/interfaces`. Check those repos before adding web UI here.
- A release is a `version` bump in the root `package.json`, then `gh release create vX.Y.Z --generate-notes`. Publishing the release publishes to npm; a draft publishes nothing.
