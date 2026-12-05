+++
id = "DEC-0009"
title = "Two hosting modes behind a single interface"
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

Former id: D-009

- **Date**: 22/10/2026 · **Status**: Active
- **Decision**: the gateway and the CLI deploy tools through a single interface, `@forgeron/hosting`, with three implementations:

  | Mode                                          | Implementation                                                                              | Cloudflare account |
  | --------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------ |
  | Forgeron Cloud (paid offer, hosting included) | Workers for Platforms: one user Worker per tool and per environment in a dispatch namespace | Forgeron's         |
  | Self-host                                     | Classic Workers created and updated through the Cloudflare API                              | the customer's     |
  | Local                                         | `forgeron dev`: local Worker (workerd)                                                      | none               |

  The interface creates the tool's Worker, creates its resources (D1, KV, R2), binds them to it, applies migrations, switches traffic and deletes it all.

- **Why**: in all three modes, the tool receives **real** Cloudflare resources. The runtime and a tool's code are identical everywhere, with no data proxy. Self-host only requires the Workers Paid plan; only the cloud pays for Workers for Platforms.
- **Rejected**: Dynamic Workers (D-008); Workers for Platforms alone (forces the purchase on the self-host customer); classic Workers alone (limit of 500 Workers per account, see below).
- **Known constraints**:
  - Classic Workers: 500 Workers per account on Workers Paid ("Limits" doc of 12/10/2026). Each tool uses one per environment, plus one per preview: previews must be deleted automatically when their branch is merged.
  - Classic Workers: a service binding is fixed when the gateway is deployed, and the script settings API we read does not allow changing it without resending the code. The gateway is therefore redeployed through the API **when a tool is added or removed**, not on every version (a tool's Worker keeps a stable name per environment).
  - Workers for Platforms: $25 per month, 20 million requests and 1,000 scripts included, then $0.02 per script ("Pricing" doc of 21/04/2026). Dedicated bindings per user Worker, declared when the code is uploaded ("Bindings" doc of 16/09/2026). Locally, the gateway can only call deployed user Workers (doc of 25/06/2026).
  - The self-host customer's Cloudflare API token is the most sensitive secret of the installation: permissions limited to Workers, D1, KV and R2.
- **Still open**: exposing self-host previews without redeploying the gateway for each branch (per-version preview URL, or HTTP access with an internal token); verifying the upload of a Worker with its D1 on Workers for Platforms (purchase required).
- **Applied in**: `packages/hosting`, `ARCHITECTURE.md` ("Hosting modes"), `sdk.md` §7, §19, §20, `white-paper.md`.
