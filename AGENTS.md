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

## Issues and slices

Work is cut as in [docs/reframing.md](docs/reframing.md) §5: milestone, project (issue of type Feature with sub-issues), slice (sub-issue of type Task: one agent, one pull request, a day or two). A slice is vertical and described by behaviour. Its form is `.github/ISSUE_TEMPLATE/task.yml`; labels are in `.github/labels.yml`.

- A slice has a mode. **AFK**: an agent finishes alone. **HITL**: a person must take a named decision; do the part that does not depend on it, then stop and ask.
- Take a slice labelled `ready-for-agent`. Blocked-by is a native dependency link: do not start a blocked slice.

### Rules for an agent

1. One slice, one branch (`feat/<issue>-<slug>`), one pull request that says `Closes #n`. One worktree per agent.
2. Read the issue, the parent, the decisions it cites. Do not widen the scope: note what you find in a new issue.
3. Tests first where the slice has behaviour. Run `vitest` on touched files while working, `bun run check` once before pushing.
4. **Stop and ask** (comment, label `needs-human`) when the slice needs a change to the public API in `docs/sdk.md`, to a contract's semantics, to a dependency rule, to the manifest schema, or when acceptance is ambiguous.
5. A choice between two real options is a decision: add it to `docs/DECISIONS.md` in the same pull request.
6. A new package, app or crate comes with its `moon.yml`, its `tsconfig.json` and its line in `docs/ARCHITECTURE.md`.
7. The pull request states what was verified and what was not.

<!-- codebase:begin agents/nanofactory -->

## Work method: Nanofactory

Work is planned and recorded in `work/` with the Nanofactory method: read `.nanofactory/METHOD.md` before a mission.

- Decisions in `work/decisions/` are the authority when `accepted`. Do not build on a `proposed` one. Only a human changes a decision's status.
- The next mission belongs to the `active` delivery of `work/plan.md`: the first `ready` one whose `depends_on` are all `done`.
- One agent runs a mission end to end (skill `nf-run`). A second, fresh agent reviews only when the mission's `review` field names a trigger (`.nanofactory/review.md`).
- A choice between real options is a decision (`nf-decide`); if it needs measuring, a bench first (`nf-bench`).
- Stop and ask only in the cases of `.nanofactory/METHOD.md` section 6.
- Statuses, report, tickets and the line in `work/log.md` go in the same pull request as the code. Non-blocking findings become tickets in `triage` in `work/tickets.md`.

<!-- codebase:end -->
