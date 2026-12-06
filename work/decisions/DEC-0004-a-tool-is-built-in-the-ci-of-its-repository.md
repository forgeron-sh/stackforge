+++
id = "DEC-0004"
title = "A tool is built in the CI of its repository"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = []
+++

Former id: D-004

- **Date**: 22/10/2026 · **Status**: Active
- **Decision**: a reusable GitHub Action runs `forgeron test`, `forgeron change check` and `forgeron deploy` in the tool's repository. The Forgeron GitHub app will come later; it installs the action and shows deployments in PRs, but **builds nothing** on the platform side.
- **Why**: no build infrastructure to host (a bundler runs under Node, not in a Worker); the same path locally, in CI and in self-host.
- **Rejected**: a platform-side build on every push (build machines to operate).
- **Still open**: replacing `FORGERON_TOKEN` with GitHub Actions OIDC; name of the action.
- **Applied in**: `sdk.md` §15 ("Publishing from GitHub"), `ARCHITECTURE.md` ("Publishing a tool"), `.github/actions/deploy` (the action, until its name is confirmed), `forgeron deploy` and the workflow written by `forgeron init` (`apps/cli`).
