+++
id = "DEC-0015"
title = "API and CLI tokens are signed, carry a `<workspace>/<tool>` audience, and have no default lifetime"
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

Former id: D-015

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: a token for the API or the CLI is `fgt.<claims>.<signature>`: claims `{ sub, aud, iat, exp }` as base64url JSON, signature HMAC-SHA256 of `fgt.<claims>` under a gateway secret, through Web Crypto. `aud` is `<workspace>/<tool>` (`acme/crm`). Roles are not in the token: the gateway resolves them at each call. The tool's runtime refuses a token whose audience is not its own (`audience` option, `403 FORBIDDEN`); the signature is checked before anything in the token is read. MCP tokens are the OAuth tokens of D-013, whose audience is the tool's resource URL.
- **Lifetime**: `issueToken` takes a required `ttlSeconds` and has no default. The values (personal API token, `forgeron login`) belong to the flows that issue them and are not decided here.
- **Why**: `sdk.md` §7, Isolation point 5: all tools of a workspace share one origin, so a token for one tool must be useless on another. A signed token needs no lookup; a per-call role resolution keeps a role change effective at once.
- **Rejected**: roles inside the token (stale until expiry); one token per workspace with the tool as a scope (one token could cover several tools).
- **Not done**: revocation (a signed token is good until `exp`); the secret's storage and rotation; the endpoints that issue tokens (SSO sign-in, FOR-82); view tokens (out of scope of FOR-38).
- **Applied in**: `apps/gateway/src/identity/` (`audience.ts`, `tokens.ts`, `authenticate.ts`); `packages/runtime` (`audience`, `Authenticated`).
