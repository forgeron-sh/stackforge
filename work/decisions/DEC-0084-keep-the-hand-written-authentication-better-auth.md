+++
id = "DEC-0084"
title = "Keep the hand-written authentication; Better Auth is not adopted (FOR-149)"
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

Former id: D-084

- **Date**: 09/11/2026 · **Status**: Active
- **Decision**: authentication stays as written in `apps/gateway/src/identity/`. Better Auth is not adopted, in whole or in part, for now. The one partial lead of the spike (`@better-auth/oauth-provider` for FOR-107) is not pursued: D-013 already answers it and D-079 serves the admin MCP.
- **Why**: `docs/spikes/better-auth.md` (4 November 2026): the session and the code are bound to the workspace and to the asking browser (D-019, D-049), the SAML verifier has a structural wrapping defence with its own tests (D-050), and domain admission writes its audit line in the same batch (D-027, D-049). Better Auth does not cover these, adds a static `node:crypto` import and needs `nodejs_compat`, and multiplies the bundle by 4 to 5.
- **Rejected**: full adoption; adopting only its OAuth provider now.
- **Revisit when**: the number of tools makes the D-013 cache cost visible (about 100 tools), or an identity feature is needed that the spike lists as covered and we lack.
- **Applied in**: nothing changes in code; `docs/spikes/better-auth.md` stays the evidence.
