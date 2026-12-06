+++
id = "DEC-0035"
title = "Tokens carry an id, are revoked from a list checked at each call, and the signing key rotates with an overlap"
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

Former id: D-035

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: completes D-015 and D-031.
  - **Lifetimes** (already in the flows, now stated in one place): personal API token 1 to 30 days chosen by the caller (`POST /auth/token`), CLI token 30 days (D-031), view token 15 minutes (D-016), session 8 hours (D-019), deployment token 90 days by default. No token lives longer than 30 days, except a deployment token, which has its own route and is not covered here.
  - **Revocation**: a token carries a random `jti`. The registry keeps `token_revocations` (`0012`): one row per revoked `jti`, or, with no `jti`, "every token of this person issued up to `at`" (the second included: when in doubt it is refused). `createCaller` asks the registry at each call, so a revocation is immediate; a revoked token is nobody. Rows are forgotten once no token they cover can be valid (30 days). `POST /auth/token/revoke {id}` or `{all:true}` for a person's own tokens (session or CLI token; `POST /auth/token` now answers the `id`); `POST /console-api/api/people/<id>/tokens/revoke` for an admin.
  - **Rotation**: `AUTH_SECRET_PREVIOUS` (comma-separated) lists the keys `AUTH_SECRET` replaced. Tokens verify against the current key, then the previous ones; nothing is signed with a previous key. Drop a key 30 days after the rotation. Sessions (8 hours) and sign-in state use the current key only: a rotation signs people out of the browser, not out of their API tokens.
  - **Audience at the gateway**: the dispatcher asks `forward` before handing a request over; a token issued for another tool is refused there with `403` (before the Worker), on `api`, `mcp`, `cli` and `/secrets` alike. The dispatcher drops `x-forgeron-user`, `x-forgeron-user-secrets` and `x-forgeron-base-url` from what the caller sent and sets them itself: until now nothing set `x-forgeron-user` in cloud mode and a caller could have supplied it.
  - **MCP tokens**: an MCP client sends the same `fgt` token (`Authorization: Bearer`) to `/t/<tool>/mcp`; the audience, lifetime, revocation and rotation above apply unchanged, and it is refused by every other tool. The OAuth authorization server of D-013 is not mounted in the Worker: a client that needs the interactive OAuth flow waits for the admin MCP (FOR-107), and no MCP client was tried.
  - **CLI token audience** (open in the FOR-38 notes): settled by D-031, `<workspace>/platform` with scope `cli`; tools refuse it, and `/t/<tool>/secrets` accepts it (D-036).
- **Why**: a signed token needs no lookup, which is why revoking needs one; the lookup is one indexed read per authenticated call. A rotation that voided every token would force every CLI and CI to sign in again.
- **Rejected**: a `kid` in the token (two keys are tried at most; the signature stays checked first); revoking by changing a per-person counter in `members` (a second write path, and no way to revoke one token); a revocation list in KV (eventual consistency: a revoked token would still work for a while).
- **Not done**: a console screen (the routes exist); revoking deployment tokens; the OAuth server for MCP (see above); proven in tests against the in-memory D1 only.
- **Applied in**: `apps/gateway/src/identity/` (`tokens.ts`, `caller.ts`, `issue.ts`), `dispatch/dispatch.ts` (`forward`), `console-api/revocations.ts`, `gateway.ts`; `packages/registry` (`0012_token_revocations`).
