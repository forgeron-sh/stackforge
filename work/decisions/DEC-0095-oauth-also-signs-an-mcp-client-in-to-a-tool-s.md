+++
id = "DEC-0095"
title = "OAuth also signs an MCP client in to a tool's MCP: `resource` names `/t/<tool>/mcp`, the token is for that tool with the `mcp` scope (FOR-171, ticket 1)"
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

Former id: D-095

- **Date**: 09/11/2026 · **Status**: Active · extends D-094
- **Decision**:
  1. **Resources**: `/oauth/authorize` takes `resource` (RFC 8707) as the workspace's admin MCP (`…/mcp`, the default) or the MCP of one tool that exists in the workspace, `…/t/<tool>/mcp`, with or without a preview branch (`…/t/<tool>@<branch>/mcp`). Any other address, a tool that does not exist, another workspace and a tool named `platform` (the audience of the admin MCP) are refused with an error page and no redirect. The resource is in the code and in the refresh token; a `resource` sent to the token endpoint must be the same (`invalid_target`).
  2. **Discovery**: `/.well-known/oauth-protected-resource/t/<tool>/mcp` (and with `@<branch>`) describes that tool's MCP and points at the same authorization server; a tool that does not exist has none (`404`). A `401` on a tool's `/mcp` carries `WWW-Authenticate: Bearer resource_metadata=…` for that document. **The gateway sets it and deletes any `WWW-Authenticate` the tool sent**: a tool says nothing about where a person signs in.
  3. **Token**: audience `<workspace>/<tool>`, scope `mcp`, one hour, renewed by the rotating refresh token, family id as `jti` (D-094). The consent page names the tool.
  4. **Where it works**: `createCaller.identify` accepts an `mcp`-scoped token **only on `/t/<tool>/mcp` and `/t/<tool>@<branch>/mcp`, and only if its audience is that tool**. On the tool's API, CLI, secrets page, on another tool, on `/mcp` of the workspace and on every platform route it is nobody. A preview is still limited to administrators and developers by the dispatcher.
  5. **The admin MCP wants the platform's audience**: `mcpBearer` now requires `<workspace>/platform` for both the CLI and the `mcp` scope. Before, it checked only the workspace, so a token for a tool would have been accepted as the person at `/mcp`; it is closed by this change and a test covers both directions.
  6. **A tool that is deleted** gets no new token: a refresh for it answers `invalid_target`; an access token of one hour already issued dies at its expiry or with the connection's revocation.
- **Why**: the Odoo gateway's use is a person connecting Claude to `/t/odoo/mcp`, not to the admin MCP; and the setup asked at connection (`docs/spikes/tool-setup-oauth.md`) needs the OAuth step to know which tool it is for. The tool's own Worker is unchanged: it still receives the person in `x-forgeron-user` from the gateway.
- **Rejected**: one token for several tools (D-013: a token is for one resource); an `mcp` token valid on every path of its tool (a client that only needs MCP should not hold an API token); a challenge written by the tool; keeping `POST /auth/token` as the only way to a tool's MCP (it stays for the CLI and API, but Claude cannot use it).
- **Known, not changed**: a tool named `platform` can still be created and its CLI-scoped traffic shares the audience name (D-028); only the OAuth resource refuses it. The `x-forgeron-user` roles are the workspace's (D-036). One connection per client and resource.
- **Not verified**: no real MCP client; the tool in the tests is a stub Worker that answers who the gateway says the caller is, not the real runtime; the consent page for a tool was not seen in a browser.
- **Applied in**: `apps/gateway/src/identity/mcp-oauth/mcp-oauth.ts`, `identity/authn/caller.ts`, `dispatch/dispatch.ts`, `pages/mcp-oauth.ts`, `gateway.ts`, `docs/sdk.md` §7 and §17, `docs/self-host.md`.
