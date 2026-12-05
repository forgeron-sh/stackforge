+++
id = "DEC-0098"
title = "The OAuth step sends a person through the tool's setup page before the click, and issues no token for a tool whose setup is incomplete (FOR-171, ticket 5)"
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

Former id: D-098

- **Date**: 09/11/2026 · **Status**: Active · third step of `docs/spikes/tool-setup-oauth.md`
- **Decision**:
  1. **At `/oauth/authorize`**, for a tool resource (D-095), once the person has a session: if the tool's latest version declares a setup and the person still has a required plain field with no value or a declared secret that is not set (`missingSetup` of `@forgeron/runtime`, the rule the `428` uses), a `GET` answers `302` to `/t/<tool>/setup?next=<the authorization request>`. The admin MCP, a tool with no setup and a tool with no published version are not affected.
  2. **The setup page keeps the way back**: it accepts `next` only if it is a path of this origin that starts with `/oauth/authorize?` (a short whitelist of characters, 2,000 at most); any other value is ignored, so the page is not an open redirect. The form keeps `next` in its action, and once the values are saved the page offers a "Continue" link to it. Back at the authorization step the setup is complete, so the person gets the consent page and its click (D-094).
  3. **No token without the setup**: a `POST` that allows the app while the setup is incomplete is refused with `400` and no code. The check is not a security control (the tool's own `428` still asks at the first call); it keeps the promise that a person is onboarded as they connect.
  4. **Why a redirect and not the form on the consent page**: the setup page already validates, stores, audits and handles secrets (D-036, D-097); a second form on the consent page would repeat all of it.
- **Rejected**: the setup fields on the consent page; a `next` that may be any same-origin path; a setup that is optional at the OAuth step; refusing at the token endpoint (the person is then past the browser step).
- **Not done**: the connectors as steps of the page (a delegated connector's consent still comes at the first call, as a `428`), the `check` call, the CLI prompt removal, a console screen. A person is sent through the setup page by a redirect: a client that does not follow the browser's navigation, or a person who closes the tab, ends the dance; the app starts it again.
- **Not verified**: no real MCP client, no browser; played in `integration/gateway-mcp-oauth.test.ts` with a session cookie and a stub tool Worker.
- **Applied in**: `apps/gateway/src/identity/mcp-oauth/mcp-oauth.ts`, `apps/gateway/src/dispatch/user-secrets.ts`; `packages/runtime/src/secrets.ts` (`missingSetup`, `next`); `docs/sdk.md` §10.
