+++
id = "DEC-0007"
title = "Catalog templates use `forgeron release`"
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

Former id: D-007

- **Date**: 22/10/2026 · **Status**: Active
- **Decision**: the templates in `templates/` are tools; they are versioned by `forgeron release` (tags `crm@1.0.0`), not by release-please. They will be excluded from `release-please-config.json` when switching to multi-component mode.
- **Why**: it is the system customers will use; the repository tests it first.
- **Rejected**: release-please for templates.
- **Applied in**: `ARCHITECTURE.md` ("Versions").
