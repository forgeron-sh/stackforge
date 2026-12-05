+++
id = "DEC-0101"
title = "The gateway asks a tool's setup `check` before it keeps what a person gave; the check is on no interface (FOR-171, ticket 6)"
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

Former id: D-101

- **Date**: 09/11/2026 · **Status**: Active · fourth step of `docs/spikes/tool-setup-oauth.md`
- **Decision**:
  1. **The action**: `setup.check` of a tool that declares one. At build, its `interfaces` is `[]` whatever the tool wrote: MCP, API and CLI never list or call it (a test calls it as an API action and gets 404).
  2. **The call**: when a person submits values at `/t/<tool>/setup` and the tool has a check, the gateway sends `POST /_f/setup-check` to the tool's **production** Worker with the person's identity headers (the gateway's own, from the person it identified), the marker header `x-forgeron-setup-check: 1` and a body `{ setup, secrets }`: the values given now over the ones already kept. The marker is **dropped by the dispatcher from what callers send**, and the runtime answers the path only with it, so reaching `/t/<tool>/_f/setup-check` from outside is a 404 (tested).
  3. **In the action**: `ctx.user.setup` and `ctx.userSecrets` are those values; **no access level is asked** (the platform is the caller, so a person with no role yet can still be onboarded); first-use checks and delegated connector tokens are skipped. It returns `{ errors: { field: "why" } }` to refuse, or nothing. A `ToolError` of `INVALID` or `FORBIDDEN` refuses with its message; any other failure, a tool that is down or an answer that is not 2xx all give "The check could not be completed. Try again." and **nothing is kept** (fail closed).
  4. **On the page**: a refusal shows "Not saved" and each message at its field (secret fields too), keeps the plain values the person typed, **never sends a secret back to the browser**, and answers `400` with `{ error: { message, fields } }` to a JSON post. Nothing is written, not the good fields either. The check is not run when nothing was given.
  5. **No Worker to ask** (the tool has no production deployment): the values are kept without a check. Said here, since a tool that is not deployed cannot be used either.
  6. **The Odoo template** declares `check: "setup.check"`: it asks Odoo (`res.users` count) with the login and key about to be kept, and says "Odoo refused this login and API key." on the key's field when Odoo answers an access denial; any other Odoo failure is not a wrong key and fails the check as "could not be completed".
- **Why**: without it nothing proves a key works until the first call fails, in a conversation with Claude. A check at the page answers where the person can act on it.
- **Cost, stated**: the check sees the plaintext values for one call, as `ctx.userSecrets` does in every call (D-036 "Know"). A tool's check can send them anywhere its network allow-list lets it: the same trust.
- **Not done**: the check is run by the web page only (the CLI's JSON route goes through the same handler, so it is checked too, but the CLI prompt is still there); no timeout of its own beyond the platform's; a preview address checks against the production Worker. A person who gives a secret cannot tell Odoo is down from a wrong key beyond the message.
- **Applied in**: `packages/runtime/src/{engine,runtime,secrets}.ts` (`checkSetup`, `SetupCandidate`, the route), `packages/compiler/src/manifest.ts`; `apps/gateway/src/dispatch/{dispatch,user-secrets}.ts` (`createToolCaller`), `compose.ts`; `templates/odoo-gateway/`; `docs/sdk.md` §10.
