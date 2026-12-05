+++
id = "DEC-0094"
title = "An MCP client signs in to `/mcp` with OAuth 2.1 written in the gateway: signed clients, codes and refresh tokens, no new table (FOR-164)"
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

Former id: D-094

- **Date**: 09/11/2026 · **Status**: Active
- **Decision** (`docs/sdk.md` §17):
  1. **Where**: the workspace origin serves `/.well-known/oauth-protected-resource` (RFC 9728, also at `/mcp`), `/.well-known/oauth-authorization-server` (RFC 8414), `POST /oauth/register` (RFC 7591), `/oauth/authorize`, `POST /oauth/token` and `POST /oauth/revoke` (RFC 7009). A `401` from `/mcp` carries `WWW-Authenticate: Bearer resource_metadata=…`, which is how a client finds them. The code is `identity/mcp-oauth/`, a sibling of `sign-in` and `cli-login` under the same dependency rules.
  2. **Clients**: public only (`token_endpoint_auth_method: none`), registered dynamically. A `client_id` is a value **signed by the gateway** (`fgo.`) holding the workspace, the registered redirect addresses (1 to 5; `https`, or `http` on `127.0.0.1`, `localhost` or `[::1]`; no credentials, no fragment) and the name the client gave. Nothing is stored. An address that is not one of the registered ones gets an error page and no redirect.
  3. **The person says yes**: `/oauth/authorize` needs the session cookie (a signed-out person is sent to `/auth/login?next=`, as for `forgeron login`) and shows a page with the client's name, the address the answer goes to and what the access is; **nothing is handed over without a click** (D-053), and the POST must come from the page (D-049). The client's name is a claim anyone can make, and the page says so by showing the address beside it. PKCE `S256` is required; `resource`, if sent, must be this workspace's `/mcp`; the only scope is `mcp`.
  4. **Tokens**: the code is signed, lasts 60 seconds, names the client, the address and the challenge, and is spent once (`cli_codes`). The access token is a platform token (`fgt.`, audience `<workspace>/platform`) with the scope **`mcp`**, **one hour**. The refresh token is signed (`fgr.`), lasts **30 days**, **rotates** (each use spends it and returns a new pair) and carries a family id. Every route other than `/mcp` asks for no scope or for `cli`, so an `mcp` token is refused there; `/mcp` accepts `mcp` and `cli` (`caller.mcpBearer`).
  5. **Revocation**: the access tokens of a connection share its family id as their `jti`, so revoking the family (`token_revocations`, D-035) ends the access tokens and the refresh token at once. `/oauth/revoke` does it for a refresh token or an access token; a refresh token used twice ends the connection (the app or a thief holds a copy); revoking all of a person's tokens, or removing them from the workspace, ends it too. The role is read at each call (D-079), so a change of role applies at once.
  6. **No elevation**: the person is the one who clicked; the admin MCP's tools are the platform's routes called as that person. A member who connects sees the member tools and nothing more.
- **Why**: the CLI token works for a developer in a terminal but a Claude connector cannot ask for it: it needs an authorization server it can discover. Writing it in the gateway keeps D-084 (hand-written authentication, a code and a verifier bound to the workspace and the browser) and needs **no migration**: the pieces that must be remembered (a code spent, a connection revoked) already have their tables.
- **Rejected**: `@cloudflare/workers-oauth-provider` (D-013's proof stores its state in KV and wraps the Worker's handler; the gateway is a Hono app over D1, and the library fixes its resources at construction); `@better-auth/oauth-provider` (D-084); a client table (a signed client is the same thing without a write); confidential clients and client secrets (a connector is a public client, and a secret in it is not a secret); long-lived access tokens without refresh (a stolen one would last); accepting the session cookie on `/mcp` (a browser can be made to send it, D-079); an `mcp` token that works on the CLI's routes.
- **Known, not changed**: anyone can register a client at a workspace origin (the page shows the name as a claim, with the address; the consent click is the control); registration has no rate limit of its own; the metadata and token endpoints answer no CORS preflight (a server-side client does not need one; a browser-only client would); one connection per refresh family: authorizing the same client again makes a second one, it does not replace the first; no screen lists or ends a person's connections (the revoke endpoint and the person-wide revocation exist); the signed `client_id` has no expiry.
- **Not verified**: **no real MCP client (Claude) was connected**; the flow is played step by step through the whole gateway in `integration/gateway-mcp-oauth.test.ts` with a simulated session. What Claude sends exactly (the order of its requests, whether it uses `resource`, the redirect address it registers) comes from the MCP specification, not from a trace. The consent page was not seen in a browser.
- **Applied in**: `apps/gateway/src/identity/mcp-oauth/`, `apps/gateway/src/pages/mcp-oauth.ts`, `apps/gateway/src/identity/authn/caller.ts`, `apps/gateway/src/gateway.ts`, `apps/gateway/src/compose.ts`, `apps/gateway/src/admin-mcp/server.ts`, `.dependency-cruiser.cjs`, `docs/sdk.md` §17, `docs/self-host.md`.
