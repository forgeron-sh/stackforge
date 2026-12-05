+++
id = "DEC-0002"
title = "TypeScript 6, not 7"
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

Former id: D-002

- **Date**: 22/10/2026 · **Status**: Active
- **Decision**: `typescript` pinned to `6.0.3`.
- **Why**: dependency-cruiser only accepts TypeScript `<7`. With 7, it analyzes **no** module ("0 modules cruised") without failing: the import rules would always pass. Observed on 22/10/2026 with dependency-cruiser 18.6.0.
- **Rejected**: TypeScript 7.0.2, used by the Odoo SDK and toolbox-poc (toolbox-poc is probably affected by the same problem, not verified).
- **Applied in**: `package.json`, `ARCHITECTURE.md` ("Tooling").
