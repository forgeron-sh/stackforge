+++
id = "DEC-0024"
title = "A seat is a person who made an authenticated call in the workspace during a calendar month"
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

Former id: D-024

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: a seat is counted per workspace and per calendar month (UTC): a person is counted once if at least one authenticated call, through any interface (MCP, API, CLI, web), reached a tool of the workspace that month. Jobs and calls made by a tool on its own behalf do not count. The store keeps only the workspace, the person's identifier and the month, nothing the identity layer does not already hold.
- **Why**: the plan is "one seat gives access to all the tools" (white paper); counting activity rather than invitations means a person with access but no use is not billed. It needs no data beyond identity.
- **Rejected**: counting every member of the workspace (bills inactive accounts); counting per day or per tool (the plan is per seat, not per tool).
- **Not decided**: price and threshold (FOR-37), invoicing and payment.
- **Decided by**: delegated on 03/11/2026; this is a product definition and the most likely one to change.
- **Applied in**: FOR-83.
