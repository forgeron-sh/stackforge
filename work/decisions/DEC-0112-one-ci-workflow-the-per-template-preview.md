+++
id = "DEC-0112"
title = "One CI workflow; the per-template preview workflow is removed"
status = "accepted"
kind = "process"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = []
+++

Former id: D-112

- **Date**: 10/11/2026 · **Status**: Active · supersedes the workflow of D-045 (the log of D-045 is left as written)
- **Decision**: `.github/workflows/ci.yml` is the only CI: one job `check` on one machine, as in the Linear repository: the PR title first (on a pull request), then lint, format, typecheck, knip, deps, neutral, templates, tokens and the tests. No shard, nothing in parallel. `.github/workflows/templates-preview.yml` is deleted, so no template is deployed as a preview by CI any more; templates are still built and tested by `bun run test`. `bun run templates:check` now only checks that each template has a config and a test.
- **Why**: one workflow and one machine to read and maintain; the four-template deploy matrix needed a workspace variable and one secret per template.
- **Not done**: the repository variable `FORGERON_WORKSPACE` and the `FORGERON_TOKEN_*` secrets are not deleted (a settings change); a branch protection that required a job other than `check` must be checked.
- **Not verified**: the workflow has not run; a single job is slower than the parallel ones it replaces, and its 30-minute timeout is a guess.
- **Applied in**: `.github/workflows/ci.yml`, `scripts/check-templates.ts`, `docs/ARCHITECTURE.md`.
