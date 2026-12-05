+++
id = "DEC-0079"
title = "The admin MCP is served at `/mcp` with a CLI token as Bearer; its tools call the platform's routes as the caller, and the audit lines say `via` the MCP"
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

Former id: D-079

- **Date**: 04/11/2026 · **Status**: Active
- **Decision** (FOR-107, `docs/sdk.md` §17):
  1. **Reach**: `POST /mcp` on a workspace origin, MCP over Streamable HTTP in its simplest form (one JSON answer per POST, no session, no stream; `initialize`, `ping`, `tools/list`, `tools/call`). Any other method keeps the JSON 404 the workspace gives its API paths. Without `AUTH_SECRET` it does not exist.
  2. **Credential**: a CLI token (`scp: cli`) sent as `Authorization: Bearer`, audience the workspace, not revoked, of a person still in the workspace (`caller.cliBearer`). A session cookie, a token issued for a tool and a deployment token are all refused: a cookie is what a page could make a browser send, and a tool's token is for that tool. OAuth for MCP clients such as a Claude connector is FOR-164.
  3. **One path with the console**: a tool is a function of a port, and the port calls the platform's Hono app in the process with the caller's identity (`identity()` and `bearer.person()` answer with the CLI token's person), so the role guard, the validation and the registry's own rules and audit lines are the console's. The folder `admin-mcp/` imports neither the registry nor another area of the gateway (rule `admin-mcp-goes-through-the-platform`, with two cases in the self-test): a shortcut would not compile through `bun run deps`.
  4. **The role is the person's, read at each call**: `tools/list` offers a person only the tools their role allows, `tools/call` refuses another with `403` before the call, and the platform's guard checks again. No tool takes a role, a person to act as or a caller; the schemas are strict, so an extra field is `400`.
  5. **Audit**: `PlatformBindings.via` is set to `VIA_FORGERON_MCP` for these calls and written by the registry in `via` for approvals, access-matrix changes, member roles, promotions and rollbacks (new optional `via` parameter of `setRoleAccessMany`, `setMemberRoles`, and `via` of `PromoteInput` and `RollbackInput`). Reads write nothing.
  6. **No secret**: no tool takes or returns a secret value (`secrets_status` is the route that gives the status); every answer goes through `redacted`, which blanks a field named `value`, `secret`, `password`, `token`, `clientSecret`, `apiKey` or `authorization`, as a second lock; a failure that is not a refusal is logged by tool name and answered as `500 FAILED` with nothing of it.
  7. **Tools**: `catalog_search`, `catalog_get`, `tools_list`, `tool_get` (member); `tool_versions`, `tool_changelog`, `secrets_status` (developer); `resources_pending`, `resources_approve`, `access_list`, `access_grant`, `access_revoke`, `tool_promote`, `tool_rollback` (admin). `destructiveHint` is on the five that change something; the others are `readOnlyHint`.
  8. **§17 amended**: `tool_changelog` is for developers (the route that carries it is); install, usage report, secret request and group grants are marked not yet available with their tickets (FOR-160 to FOR-165).
- **Choices inside the tools**: `access_grant` and `access_revoke` take a member (`person`, id or email, and `role`) or a cell (`tool`, `role`, `action`); a revoked cell is an explicit refusal (`allowed: false`), not a return to the manifest's default, which the console still does. `tool_promote` never sets `allowDestructive`; a migration that drops data stays in the CLI. `resources_approve` only approves; rejecting stays in the console.
- **Why**: the MCP is where an instruction slipped into a document could turn into an action, so it gets no path of its own to the registry and no more rights than the person has.
- **Rejected**: the stdio `forgeron mcp` (out of scope); accepting the session cookie (a browser can send it); an elevated service identity for the MCP; moving `/promote` and `/rollback` behind the platform guard (they keep their own checks and answer shape, D-075, and an admin's identity reaches them as the CLI's does).
- **Known, not changed**: `/promote` and `/rollback` name the actor by email in the audit line while the access lines name the person's id (as for the CLI). The token of a CLI login lives 30 days and cannot be revoked before except through the person's revocation (D-035). A person who is both a CLI user and an MCP client has one token for both.
- **Not verified**: no real MCP client (Claude) was connected, only JSON-RPC over the gateway in tests; no deployed gateway; hosting is simulated for the promotions.
- **Applied in**: `apps/gateway/src/admin-mcp/`, `compose.ts`, `gateway.ts`, `identity/authn/caller.ts`, `platform/{app,access-matrix,approvals,members,bearer}.ts`, `deploy/promote.ts`, `packages/registry/src/{deploy.ts,modules/access,modules/members}`, `.dependency-cruiser.cjs`, `docs/sdk.md` §17.
