+++
id = "DEC-0114"
title = "The Odoo gateway leaves `templates/`: the launch catalogue is three templates, business tools live in tools repositories of their own"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0165"]
+++

Former id: D-114

- **Date**: 10/11/2026 · **Status**: Active · replaces D-088
- **Decision**:
  1. `templates/odoo-gateway` (tool `odoo`) is removed from the repository, with `docs/examples/02-odoo-gateway.md` and `docs/odoo-gateway-in-claude.md`. It moves to Edicia's tools repository, a repository of Forgeron tools like any customer's (`docs/sdk.md` §2: one folder per `forgeron.config.ts`).
  2. The launch catalogue is `crm`, `inventory` (the data hub) and `dashboard`, maintained by the core team. A template is a generic tool any workspace can use; a tool written for one company's systems is not one.
  3. The Odoo manifest stays in `packages/ui/src/architecture/fixtures.ts` as a static fixture of a tool without a database; tests that use `odoo` as a tool name are unchanged.
- **Why**: Odoo is one company's back office, not a standard tool; a business tool belongs to the repository of the company that runs it. Such repositories are meant to become marketplaces a workspace can add (to come).
- **Rejected**: keeping it as a fourth template (the catalogue would carry a tool nobody outside its company installs); keeping it as an untested example in `docs/examples/` (an example nobody builds breaks silently, D-088's reason).
- **Lost**: the SDK's integration tests no longer cover a tool without a database that uses per-person secret fields with a `kind`, a setup `check` and `network.allow` together; the unit tests of `manifest`, `runtime` and `sdk` still cover each.
- **Applied in**: `templates/`, `apps/site/src/pages/index.astro`, `packages/ui/src/architecture/fixtures.ts`, `packages/sdk/src/config.test.ts`, `docs/ARCHITECTURE.md`, `docs/README.md`, `docs/sdk.md`.
