+++
id = "DEC-0086"
title = "Public npm names: `forgeron` for the CLI, `@forgeron/*` for the packages"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = []
+++

Former id: D-086

- **Date**: 09/11/2026 · **Status**: Active
- **Decision** (FOR-33): the CLI is published as `forgeron`, so that `npx forgeron` works; the SDK and the other packages as `@forgeron/sdk`, `@forgeron/runtime`, and so on, as the repository already names them. Trusted publishing from GitHub Actions is the only way to publish (D-005's release flow).
- **Why**: `npm view` on 09/11/2026 answered 404 for `forgeron`, `@forgeron/sdk` and `@forgeron/cli`, so the names looked free then. A 404 for a scope name does not prove that the `@forgeron` organisation is free to create: that is checked when it is created.
- **Not done**: no name is reserved and nothing is published (FOR-96, FOR-93). Both need the owner's npm account. See D-122 for the build and the release.
- **Applied in**: `docs/ARCHITECTURE.md` (open decisions).
