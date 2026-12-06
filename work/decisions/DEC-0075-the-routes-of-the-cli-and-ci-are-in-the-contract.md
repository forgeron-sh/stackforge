+++
id = "DEC-0075"
title = "The routes of the CLI and CI are in the contract and mounted on the Hono app; the CLI calls them through the typed client"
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

Former id: D-075

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **Step 7, CLI part** (FOR-154): `/whoami`, `/deploy-tokens`, `/deploy` (`POST` and `DELETE`), `/promote`, `/rollback`, `/auth/token`, `/auth/token/revoke` and `/auth/cli/token` are route objects of `@forgeron/platform-contract` (`bearer.ts`), with their request and answers, and have an entry in `addresses`. The hand-written pages of `/auth/` (sign-in, `GET` and `POST /auth/cli`) are not routes of the API and stay as they are.
  2. **Mounted on the same app**: `createPlatform` mounts them (`apps/gateway/src/platform/bearer.ts`) and `createGateway` reaches them for these paths instead of calling the handlers itself. The app is told which path a request came on (`surface`: `console` for `/console-api/…`, `root` for these): a route answers on its own surface only, so `/console-api/whoami` is 404 as it was. Without `AUTH_SECRET` they are not reached, as before.
  3. **The handlers stay**: `handleDeploy`, `handlePromote`, `handleRollback`, `handleCreateDeployToken`, `handleIssueToken`, `handleRevokeToken` and `handleCliToken` keep their checks, because the order is part of what they promise (a deployment token is tried before a session; a method a path does not take is answered by the handler; 501 for a gateway with no Cloudflare account comes before the method check). These routes answer `{ error: { code, message } }`, the shape the CLI reads, not the console's `{ error, message }`: the contract says so (`PlatformErrorSchema`). Like the database explorer (D-070), they are not `app.openapi` routes and not in `/api/openapi.json`, which is the console's document served under `/console-api`.
  4. **The CLI** (`deploy`, `preview close`, `promote`, `rollback`, `token create`, `login`, `whoami`) calls them with `platformClient(endpoint, token)` (`apps/cli/src/platform-client.ts`), the contract's client with the Bearer token. It imports `@forgeron/platform-contract/client` only: no schema, no zod. The console's promote, rollback and close preview go through the same routes with `typedPlatform` over its `sendPlatform`. The client answers a body that is not JSON with a status and no body (it used to throw), which is what the CLI did before.
  5. **A bug the types found**: `forgeron preview close` read `closed` in the answer while the gateway says `removed`, so it always printed "had no preview". It reads `removed` now; the test's simulated gateway said `closed` and was corrected.
- **Measured** (one build each, 04/11/2026, origin/main against this change): gateway bundle 1,182,974 → 1,191,773 bytes raw, 256,902 → 258,451 gzip (no `node:*`, nothing external); console production bundle (`vite build`, JS and CSS, Node's default gzip level): 585,826 → 586,556 raw, 181,439 → 181,579 gzip (the address entries and `typedPlatform`; no schema). The CLI is not bundled.
- **Not changed on purpose**: no Origin check on these routes (D-073 covers `/console-api`): the console's session calls to `/promote`, `/rollback` and `/deploy` are as exposed as before. `forgeron secrets` still calls `/api/tools/…` at the root of the workspace (the gateway answers 404 there: the routes are under `/console-api`); it is not in this change.
- **Not verified**: no real gateway or Cloudflare account; the CLI tests run against HTTP servers that simulate the gateway.
- **Applied in**: FOR-154 (CLI); `packages/platform-contract/src/bearer.ts`, `apps/gateway/src/platform/bearer.ts`, `apps/gateway/src/gateway.ts`, `apps/cli/src`.
