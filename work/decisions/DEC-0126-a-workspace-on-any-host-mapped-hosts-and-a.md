+++
id = "DEC-0126"
title = "A workspace on any host: mapped hosts and a default workspace beside the subdomain; one primary origin per workspace"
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

Former id: D-126

- **Date**: 12/11/2026 · **Status**: Active · Completes `sdk.md` §7 (a workspace is one label under the base domain) and D-123 (the audience of CI tokens)
- **Decision** ([`self-host.md`](../../docs/self-host.md), "Serving a workspace on any address"):
  1. **Which workspace a host serves.** Two optional gateway settings beside `BASE_DOMAIN`: `WORKSPACE_HOSTS` (`host=workspace,host=workspace`: exact hosts, checked first) and `DEFAULT_WORKSPACE` (single-workspace mode: any host that is neither mapped nor `<workspace>.<BASE_DOMAIN>`, checked last). With neither, nothing changes. `BASE_DOMAIN` becomes optional when one of them is set. One resolver (`workspaceHosts`, `kernel/workspace.ts`) answers for the gateway, the dispatcher and both sign-ins.
  2. **One primary origin per workspace**: its first mapped host, else `https://<workspace>.<BASE_DOMAIN>`; a default workspace with neither uses each request's origin. It is the address the gateway shows, mails and checks, whatever host the request came on: the console's address, tool, channel and MCP addresses in the console and the catalog, invitation and secret mails, the OIDC and SAML redirect URIs and the connectors' consent callback, the GitHub App's manifest and redirects, the deploy workflow's endpoint, and the deployment addresses.
  3. **The audience of a GitHub Actions token is the primary origin only**, on any host: a token that names another accepted host is refused. One audience, stated once, is easier to reason about than a list that grows with each host.
  4. **On another accepted host**: the console, `/t/<tool>`, sign-in by email code, CLI and deploy tokens work as on the primary origin. Cookies stay host cookies (`__Host-`, no `Domain`): a session belongs to the host that set it. Single sign-on started there (`GET /auth/login` that reaches OIDC or SAML) is redirected to the primary origin first, where the provider sends people back. MCP OAuth answers with the host the client connects to (its documents name that host), since its authorization page needs that host's session; its tokens name a tool, so they work on every host.
  5. **Install.** `forgeron platform install --host <host>=<workspace>` (repeatable; `workers.dev` stands for the gateway's own workers.dev host; `none` forgets them), `--default-workspace <workspace>` (`none` forgets it) and `--workers-dev` (reads the account's workers.dev subdomain, turns on `POST /workers/scripts/<worker>/subdomain` with previews off, prints the address). They are kept on later runs like the identity settings (`inherit`). `--domain` is optional with `--workers-dev` or `--host`: without it no zone, record or route is touched and the base domain of the previous version is kept. A first install needs `--domain`, `--host` or `--default-workspace`. `forgeron platform status` shows the hosts, the default and the workers.dev address, and checks the route only with `--domain`.
- **Why**: the gateway knew a workspace only by `<workspace>.<BASE_DOMAIN>`, so an install whose domain became unreachable (a registrar suspension) could not be served anywhere else, not even on the Worker's own workers.dev address. Addresses were built from `BASE_DOMAIN` in many places; one primary origin keeps what must stay stable (the GitHub App, CI tokens, identity provider registrations) in one place.
- **Rejected**: accepting every served host as a CI audience (a token minted for one host would be good on all, and the list would change with each mapping); the request's host as the address in mails and the console (a link would depend on where the sender happened to be); a cookie shared across hosts (`Domain` cannot span unrelated hosts, and workers.dev is a public suffix); JSON for `WORKSPACE_HOSTS` (a plain list is easier to type in the dashboard); a separate `PRIMARY_HOST` setting (the first mapped host says it without a second place to keep in step).
- **Not done**: the install does not route a mapped host other than workers.dev to the gateway (a route or a custom domain is the operator's); `--workers-dev` never turns the address off; the CLI's `--workspace <host>` still reads the workspace from the host's first label, so a workers.dev address is given to `forgeron login` and `forgeron link` with `--endpoint`.
- **Not verified**: the workers.dev calls (`GET /accounts/<id>/workers/subdomain`, `POST /accounts/<id>/workers/scripts/<worker>/subdomain`) are written from Cloudflare's API reference and tested against a simulated account only, not against Cloudflare; the gateway on a real workers.dev address.
- **Applied in**: `apps/gateway/src/kernel/workspace.ts`, `compose.ts`, `gateway.ts`, `env.ts`, `dispatch/dispatch.ts`, `identity/sign-in/{auth,email-auth}.ts`, `platform/app.ts`, `integration/gateway-hosts.test.ts`; `packages/platform-contract/src/workspace.ts`; `apps/cli/src/commands/{platform,platform-status,gateway-identity}.ts`; `apps/console/src/workspace.ts`, `features/settings/pages/general.tsx`; `docs/self-host.md`, `ARCHITECTURE.md`, `archive/console-ux.md`.
