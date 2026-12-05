+++
id = "DEC-0080"
title = "A self-host preview is reached by a service binding the gateway adds to itself when the preview first serves; no per-version URL, Cloudflare Preview or HTTP token"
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

Former id: D-080

- **Date**: 06/11/2026 · **Status**: Active
- **Decision**: the redeploy of the gateway for each new branch is the design, not a problem to remove: a preview is a Worker of its own, bound as `TOOL_<WORKER>` on its first `activate` and unbound on `teardown` (D-017, D-029, D-032); later pushes to the branch redeploy nothing. The leads of FOR-20 are rejected: per-version URLs (public, production resources, no isolation, no Durable Object Workers), Cloudflare Previews (a service binding from a Preview reaches the production deployment only, so the gateway cannot select a Preview; public URL), an HTTP token (removes the premise of D-036 that only the gateway reaches a tool). Closes the "Still open" line of D-009 and the "Open decisions" row of `ARCHITECTURE.md`.
- **Proof**: a preview already runs on a real install: `/t/crm@fabriks-test-2` on demo.fabriks.cc, MCP `tools/list` answered 200 (checked by the parent session on 04/11/2026; not re-run for this decision). It proves that a preview Worker is bound to the gateway and served at `/t/<tool>@<branch>`. It does not prove: two previews deployed at the same moment, teardown, the time and size of a bind, behaviour near 500 Workers, or a gateway rollback after many binds.
- **Why**: see `docs/spikes/self-host-previews.md`: bounded cost (two redeploys per branch and tool), no binding limit documented for service bindings, the 500-Workers cap is hit first (`workers/platform/limits`, 2026-10-29).
- **Not done**: serializing concurrent binds, sweeping stale previews, showing the Worker budget, keeping a known-good gateway version (tickets proposed in the report).
- **Applied in**: `docs/spikes/self-host-previews.md`.
