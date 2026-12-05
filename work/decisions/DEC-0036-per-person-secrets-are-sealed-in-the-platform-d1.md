+++
id = "DEC-0036"
title = "Per-person secrets are sealed in the platform D1, typed at the gateway, and handed to a call as the caller's own only"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0102"]
+++

Former id: D-036

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: `resources.userSecrets` (`sdk.md` §10). The gateway keeps them in `user_secrets` (`0013`), one row per tool, person and name, sealed with `SECRETS_KEY` (AES-GCM, the slot `user/<tool>/<person>/<name>` is the additional data). The person types them at `/t/<tool>/secrets`, which **the gateway serves itself**: the page (web), the same route with JSON (CLI, `forgeron secrets set <NAME> --user`: hidden prompt, never an argument), and the link every `428` and MCP error points to. For a call, the gateway adds the caller's own values to the request in `x-forgeron-user-secrets` and the compiler's Worker entry gives the runtime a store that reads only that header; the runtime answers `428 SECRET_REQUIRED` with the link when one is missing.
  - **MCP**: elicitation in URL mode (MCP 2025-11-25), the only mode meant for a secret: with `MCP-Protocol-Version` ≥ `2025-11-25` the call fails with the JSON-RPC error `-32042` carrying `elicitations: [{mode: "url", elicitationId, url, message}]`; older clients get the link in the text of the tool error. Form-mode elicitation is refused on purpose (the value would cross the client and the model's context).
  - **CLI**: `forgeron secrets set <NAME> --user` and `promptUserSecrets` (what a tool command calls on a `428`, with the tool's own label and reason). The commands `forgeron <tool> <group> <verb>` do not exist yet, so the on-demand prompt has no caller beyond this command.
  - **Never visible to the developer**: the form and the stored value never reach tool code except as `ctx.userSecrets` of the person who typed them, in that person's own call; no route returns a value (the page shows a field as set, the admin sees names), the platform key is not in a tool Worker, nobody can set the header, and the log of the runtime never prints one. The code of an action does see the caller's value while it runs, because that is its use; what it cannot do is read anyone else's.
  - **Revocation**: `GET /console-api/api/tools/<tool>/user-secrets` (names per person) and `DELETE …/user-secrets/<person>[/<NAME>]` for an admin. The person is asked again on the next call. The console screen is out of scope of FOR-95.
- **Why**: a Worker of the tool has no D1 of the platform (isolation) and the developer owns its code, so the store and the form cannot be in it; the header is safe because only the gateway reaches a tool Worker (D-017) and the dispatcher drops what callers send.
- **Rejected**: asking in the middle of an MCP call (a Worker answers plain JSON with no session; a Durable Object per client would be needed for it); form-mode elicitation for a secret; one secret per environment (the spec says per person and per tool); a value-returning route even for the owner (rotation is by typing again).
- **Not done**: elicitation completion notification (`notifications/elicitation/complete` needs a stream); proven in tests with the real runtime behind the gateway and the in-memory D1, no real MCP client, browser or Worker deployment was tried; the `x-forgeron-user` roles forwarded are the workspace's, the mapping to the tool's roles belongs to the access matrix work.
- **Applied in**: `apps/gateway/src/dispatch/user-secrets.ts`, `console-api/revocations.ts`; `packages/runtime` (`mcp.ts`); `packages/compiler/src/build.ts` (Worker entry); `apps/cli/src/commands/user-secrets.ts`, `secrets.ts`; `packages/registry` (`0013_user_secrets`).
