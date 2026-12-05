+++
id = "DEC-0001"
title = "Adopt the tooling and conventions of siages"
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

Former id: D-001

- **Date**: 22/10/2026 · **Status**: Active
- **Decision**: the repository adopts the tooling of siages (Epitech project, October 2026): proto, Bun, moon, oxlint, oxfmt, Vitest, knip, dependency-cruiser, lefthook, commitlint (Conventional Commits), release-please; the same GitHub workflows (CI, Release, Deploy), issue and PR templates, `CONTRIBUTING`, `SECURITY`, `CODE_OF_CONDUCT`. Also taken from the Odoo SDK: `.editorconfig`, a workaround for a global `core.hooksPath` in `prepare`.
- **Why**: so that all our repositories look alike.
- **Rejected**: the mirror workflow to the Epitech repository (specific to siages).
- **Added**: a PR title check in CI, because the title becomes the merged commit that release-please reads.
- **Applied in**: root files, `.github/`, `.moon/`, `ARCHITECTURE.md` ("Tooling").
