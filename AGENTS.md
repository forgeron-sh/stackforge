# Forgeron — repository guidelines

Monorepo for the Forgeron SDK, CLI, runtime, platform and templates. Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) before creating an app, a package or a template; [docs/sdk.md](docs/sdk.md) is authoritative for the public API.

## Commands

- Toolchain pinned in `.prototools`; run `proto use` once, then `bun install`.
- `bun run check` before pushing: types, lint, format, tests, knip, deps, import-rule self-test, licences.
- The pre-push hook runs `bun run check` under a machine-wide lock (one at a time, tests capped at 4 workers) and skips it for documentation-only pushes. Never run several full checks in parallel, and run `vitest` on the files you touched rather than the whole suite while iterating.
- After a change: `bun run format` (oxfmt, two spaces, double quotes, semicolons).

## Rules

- Conventional Commits (commitlint). No co-author line.
- A new app, package or template: a `moon.yml`, a `tsconfig.json` extending `@forgeron/tsconfig`, and the matching entry in `docs/ARCHITECTURE.md`.
- Respect the rules in `.dependency-cruiser.cjs`: never import between apps; the runtime stays free of `node:*`; templates only use the public API.
- No real secret in the repository, tests, fixtures or logs. Upstreams (Odoo, Microsoft) are simulated in tests.
- Versions pinned exactly in `package.json` files (no `^`).

## Missions

Work is planned and recorded in [`work/`](work/README.md) with the Nanofactory method (the section at the end of this file, and [`.nanofactory/METHOD.md`](.nanofactory/METHOD.md)): deliveries (the milestones of [docs/reframing.md](docs/reframing.md) §6), missions (one agent, one pull request, described by behaviour), decisions and tickets. Bugs are still reported as GitHub issues (`.github/ISSUE_TEMPLATE/bug.yml`).

- A mission has a `mode`. **`afk`**: an agent finishes alone. **`hitl`**: a person must take a named decision; do the part that does not depend on it, then set the mission `human` and ask.
- Take the next `ready` mission of the `active` delivery whose `depends_on` are all `done`; do not start one whose dependencies are not.

### Rules for an agent

1. One mission, one branch (`feat/MIS-nnnn-<slug>`), one pull request that names the mission. One worktree per agent.
2. Read the mission, its delivery and the decisions it lists. Do not widen the scope: note what you find as a ticket without a number in `work/tickets/triage/`.
3. Tests first where the mission has behaviour. Run `vitest` on touched files while working, `bun run check` once before pushing.
4. **Stop and ask** (set the mission `human`, and a `QST` ticket when the question outlives the session) when the mission needs a change to the public API in `docs/sdk.md`, to a contract's semantics, to a dependency rule, to the manifest schema, or when acceptance is ambiguous.
5. A choice between two real options is a decision: a `proposed` file in `work/decisions/` (skill `nf-decide`) in the same pull request; only the owner accepts it.
6. A new package, app or crate comes with its `moon.yml`, its `tsconfig.json` and its line in `docs/ARCHITECTURE.md`.
7. The pull request states what was verified and what was not.

<!-- codebase:begin agents/nanofactory -->

## Work method: Nanofactory

Work is planned and recorded in `work/` with the Nanofactory method: read `.nanofactory/METHOD.md` before a mission.

- Decisions in `work/decisions/` are the authority when `accepted`. Do not build on a `proposed` one. Only a human changes a decision's status.
- The next mission belongs to the `active` delivery of `work/plan.md`: the first `ready` one whose `depends_on` are all `done`.
- One agent runs a mission end to end (skill `nf-run`). It claims the mission by pushing its branch first; a branch that exists means the mission is taken. Past its `budget`, it stops with `problem`.
- A mission writes only its folder, the code, and the tickets it creates or closes. A finding becomes a ticket without a number in `work/tickets/triage/`; numbers are given when tickets are sorted (`nf-plan`).
- A second, fresh agent reviews only when the mission's `review` field names a trigger (`.nanofactory/review.md`).
- A choice between real options is a decision (`nf-decide`); if it needs measuring, a bench first (`nf-bench`).
- Stop and ask only in the cases of `.nanofactory/METHOD.md` section 6.
- Several missions at once: skill `nf-orchestrate`. An orchestrator merges alone only `afk` missions without review and with green CI; the owner merges the rest.
- Run `python3 .nanofactory/check.py` before pushing.

<!-- codebase:end -->
