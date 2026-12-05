+++
id = "DEC-0088"
title = "The launch catalogue is the four templates of `templates/`, maintained by the core team"
status = "superseded"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = "DEC-0114"
amended_by = []
+++

Former id: D-088

- **Date**: 09/11/2026 · **Status**: Replaced by D-114
- **Decision** (FOR-30): the launch catalogue holds `crm`, `odoo-gateway`, `inventory` (the data hub) and `dashboard`, the four that CI builds and previews (D-045). The core team maintains them; a template is added only with a test and a place in `templates-preview.yml`.
- **Why**: they are the SDK's integration tests, so they are kept working anyway; the white paper lists exactly these (CRM, contact records, data hub, API gateway, dashboard). A catalogue of tools nobody tests would break silently.
- **Not done**: no individual owner is named (that is for the team); no template is published into `@templates` on a real install yet (D-081).
- **Applied in**: `docs/ARCHITECTURE.md`.
