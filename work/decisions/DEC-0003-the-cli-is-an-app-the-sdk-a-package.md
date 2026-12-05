+++
id = "DEC-0003"
title = "The CLI is an app, the SDK a package"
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

Former id: D-003

- **Date**: 22/10/2026 · **Status**: Active
- **Decision**: the `forgeron` binary lives in `apps/cli` (`@forgeron/cli`); what a tool imports lives in `packages/sdk` (`@forgeron/sdk`). `sdk.md` §18 planned a single `forgeron` package containing both.
- **Why**: the SDK stays light and free of Node dependencies; the CLI evolves without republishing the SDK. The CLI depends on the SDK, never the other way around.
- **Still open**: the public npm name (lead: publish the CLI as `forgeron` to keep `npx forgeron`).
- **Applied in**: `apps/cli`, `packages/sdk`, `ARCHITECTURE.md`.
