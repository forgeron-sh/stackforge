+++
id = "DEC-0023"
title = "No tool owner role: workspace roles only"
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

Former id: D-023

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: there is no "tool owner" role distinct from the workspace roles. Administering a tool (deployment tokens, approvals, secrets) requires the workspace's `admin` level. A developer who must administer a tool is given that level.
- **Why**: a second role axis changes role resolution and the minimum-role rules of the admin MCP (FOR-90, FOR-107) for a need that is not shown; the workspace roles are already enforced identically on every interface.
- **Rejected**: a per-tool owner role (more rules to prove on every interface).
- **Revisit when**: a developer must administer their tool without workspace admin rights.
- **Decided by**: delegated on 03/11/2026; revisable.
- **Applied in**: FOR-100 closed.
