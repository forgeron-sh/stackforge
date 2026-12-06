+++
id = "DEC-0039"
title = "The matrix is a set of overrides in the platform D1, forwarded to the tool at each call in `x-forgeron-user`"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0143"]
+++

Former id: D-039

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: the roles × actions matrix of a tool is the manifest's access levels (default) plus one `role_access` row per cell an admin set (`0006_role_access`); no version is involved. At each call the gateway (`forwardIdentity`, through the dispatcher's `forward` hook) resolves the caller, reads `registry.accessFor(tool, roles)` (the overrides of the caller's own roles) and sends `{ id, email, name, roles, access }` in `x-forgeron-user`; the runtime's one check (`mayCall`) gives an override priority over the levels, on MCP, API, CLI and Web alike. Nothing is cached, so an edit applies to the next call. The dispatcher always deletes `x-forgeron-user` from what the client sent (D-035's `INTERNAL_HEADERS`). The roles and actions of the matrix are those of the version production serves (else the latest): the console cannot add a role or an action, only move who may call.
- **Why**: the check stays in the runtime where FOR-90 put it, so no interface can skip it, and the override is read where the roles already are. A header the client could set would have let anyone choose their identity.
- **Rejected**: copying the matrix into each tool's environment (needs a deployment per edit); a per-interface check in the gateway (four copies to keep equal); caching the overrides in the gateway (a stale grant after a revoke).
- **Not done**: views were left to a later change (done in D-043); an override of a role or action that a later version removes stays in the table and is ignored.
- **Applied in**: FOR-43; `apps/gateway/src/dispatch/user-secrets.ts` (`forwardIdentity`); `packages/runtime` (`mayCall`).
