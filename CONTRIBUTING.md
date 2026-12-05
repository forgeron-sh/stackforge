# Contributing to Forgeron

This guide explains how to set up the project, propose a change and take it all the way to production.

## Prerequisites

Tool versions are pinned in `.prototools` and installed by [proto](https://moonrepo.dev/proto).

```bash
proto use
bun install
```

`bun install` also installs the git hooks (lefthook).

## Running the project

```bash
bun run dev
```

The repository layout (apps, packages, templates, environments) is described in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Proposing a change

1. Start from an up-to-date `main` and create a branch (`feat/…`, `fix/…`, `docs/…`).
2. Keep commits small and focused.
3. Run `bun run check` before pushing (the `pre-push` hook does it too).
4. Open a pull request against `main` and fill in the template.
5. Wait for a green CI and at least one approving review before merging (squash).

### Commits

Messages follow [Conventional Commits](https://www.conventionalcommits.org/), checked by commitlint on `commit-msg`. The PR title is checked in CI: it becomes the merged commit message.

```text
feat(sdk): add the rateLimit option to actions
fix(gateway): reject a token whose audience does not match the tool
docs: clarify the expand / contract rule for migrations
```

Usual scopes: `sdk`, `cli`, `runtime`, `compiler`, `manifest`, `ui`, `gateway`, `site`, `template-<name>`, `connector-<name>`, `ci`.

The type determines the next version (see [Versions and changelog](#versions-and-changelog)).

### Checks

| Command                | Check                                      |
| ---------------------- | ------------------------------------------ |
| `bun run lint`         | Lint (oxlint)                              |
| `bun run format:check` | Formatting (oxfmt); `bun run format` fixes |
| `bun run typecheck`    | TypeScript types                           |
| `bun run test`         | Tests (Vitest)                             |
| `bun run knip`         | Unused code and dependencies               |
| `bun run deps`         | Import rules between packages              |
| `bun run check`        | All of the above                           |

## CI/CD

| Branch       | Use                              | Trigger                                |
| ------------ | -------------------------------- | -------------------------------------- |
| `main`       | Integration, CI on every PR      | `.github/workflows/ci.yml`             |
| `staging`    | Cloudflare staging deployment    | merge → `.github/workflows/deploy.yml` |
| `production` | Cloudflare production deployment | merge → `.github/workflows/deploy.yml` |

Secrets required in the `staging` and `production` GitHub environments: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.

## Versions and changelog

Versions are managed by release-please (`.github/workflows/release.yml`). Every merge to `main` updates a "release" PR; merging it creates the `vX.Y.Z` tag and the GitHub release, updates `CHANGELOG.md` and deploys to staging.

The version follows from the commits: `fix` → patch, `feat` → minor, `feat!` or `BREAKING CHANGE` → major (minor while the version is `0.x`). `ci`, `chore`, `docs`, `refactor` and `test` do not trigger a release. To force a version, add `Release-As: X.Y.Z` in the commit footer.

A single version for the whole repository until the first npm publication; after that, one version per component (see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#versions)).

## Missions and modes

Work is planned and recorded in [`work/`](work/README.md) with the Nanofactory method ([`.nanofactory/METHOD.md`](.nanofactory/METHOD.md)). A **delivery** is an outcome a person can see (the milestones of [docs/reframing.md](docs/reframing.md) §6, in [`work/plan.md`](work/plan.md)); a **mission** is one agent, one pull request, described by behaviour rather than files, written from `.nanofactory/templates/mission.md`. Decisions are files in [`work/decisions/`](work/decisions/); open questions, risks and debts are tickets in [`work/tickets.md`](work/tickets.md). A spike is a question whose output is a document in `docs/spikes/`.

Each mission has a `mode`: **`afk`** (an agent finishes alone) or **`hitl`** (a person must take a named decision, and the mission says which). Dependencies are the mission's `depends_on`. A mission ready for an agent is `ready`; one where an agent stopped is `human`.

Rules for a contributor, human or agent, taking a mission:

1. One mission, one branch (`feat/MIS-nnnn-<slug>`), one pull request that names the mission. One worktree per agent.
2. Read the mission, its delivery and the decisions it lists. Do not widen the scope: add what you find as a ticket in `triage` in `work/tickets.md`.
3. Tests first where the mission has behaviour. `vitest` on touched files while working, `bun run check` once before pushing.
4. Stop and ask (the mission goes to `human`) when it needs a change to the public API in `docs/sdk.md`, to a contract's semantics, to a dependency rule or to the manifest schema, or when acceptance is ambiguous.
5. A choice between two real options is a decision: a `proposed` file in `work/decisions/` in the same pull request; only the owner accepts it.
6. A new package, app or crate comes with its `moon.yml`, its `tsconfig.json` and its line in `docs/ARCHITECTURE.md`.
7. The pull request states what was verified and what was not, and carries the mission's report, statuses and line in `work/log.md`.

## Reporting a bug or suggesting an idea

Open an issue with the bug template; an idea goes to the owner, who records it as a ticket in `work/tickets.md`. For a security vulnerability, follow [SECURITY.md](SECURITY.md) and do not open a public issue.

## Code of conduct

By participating, you agree to the [code of conduct](CODE_OF_CONDUCT.md).
