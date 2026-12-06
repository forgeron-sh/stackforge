# Work

The plan, the decisions and the missions of this repository, following the Nanofactory method (`.nanofactory/METHOD.md`). Plain files, read and edited directly.

Start with `plan.md` (what is active), then `product.md`, `decisions/` (the accepted ones are the authority) and `tickets/`. Each mission's telemetry is the front matter of its `report.md`; the former `log.md` is in `archive/`.

## Local conventions

- Check command: `bun run check` (types, lint, format, tests, knip, deps, import-rule self-test, licences, the repository's own checks, and `bun run work:check`, which runs `python3 .nanofactory/check.py`; CI runs it too), once before pushing, never several in parallel. While working, `vitest` on the files you touched.
- Format: `bun run format` after a change (oxfmt).
- Commits: Conventional Commits, checked by commitlint; no co-author line. Tracking files are `docs(work): ...`.
- Branches: one mission, one branch, one worktree per agent: `feat/MIS-nnnn-<slug>` (or `fix/`, `docs/`), one pull request against `main`. The branch is the claim: an agent pushes it before anything else, and a branch that exists on `origin` with the mission's id means the mission is taken.
- Tickets: one file per ticket in `tickets/`. Since Nanofactory 0.3.0 (2026-12-06), `tickets.md` is split into files; its priority `normal` became `medium`. `nanofactory.toml` marks the entities numbered before that migration as history for the check.
- Mode: a mission's `mode` is the former AFK/HITL of the roadmap. `afk`: an agent finishes alone. `hitl`: a person takes a named decision; the agent does the part that does not depend on it, then sets the mission `human` and asks.
- Stop and ask also when a mission needs a change to the public API in `docs/sdk.md`, to a contract's semantics, to a dependency rule (`.dependency-cruiser.cjs`) or to the manifest schema (`.nanofactory/METHOD.md` section 6).
- Spikes stay in `docs/spikes/` and handoffs in `docs/handoff/`: a mission's `context` links them. A new spike is a document in `docs/spikes/`; what it learnt can also be kept as a `RES` entry in `research/`.
- History kept where it was: `docs/reframing.md` (the roadmap as written, and the product design), `docs/DECISIONS.md` (now a pointer: `D-nnn` is `DEC-0nnn` in `decisions/`).
- Roadmap items (R-01, C-01, …) keep their ids in the deliveries; a mission written for one names it in its title or `context`.
