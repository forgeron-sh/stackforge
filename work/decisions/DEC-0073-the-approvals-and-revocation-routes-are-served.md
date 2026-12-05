+++
id = "DEC-0073"
title = "The approvals and revocation routes are served by Hono; a write that a browser sends from another origin is refused on the whole console API"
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

Former id: D-073

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **Last write-route PR** (FOR-153): `GET /api/approvals`, `POST /api/approvals/<id>` (the registry audits a decision and refuses a second one), `POST /api/people/<id>/tokens/revoke`, `GET /api/tools/<tool>/user-secrets` and `DELETE …/user-secrets/<person>[/<NAME>]` (D-035, D-036; a value never comes out), all for admins, are route objects in `packages/platform-contract` (`approvals.ts`, `revocations.ts`) served from `apps/gateway/src/platform/approvals.ts`; `console-api/approvals.ts` and `revocations.ts` are deleted. After this, the legacy chain holds only the consent routes. Same JSON and status codes: `403` messages (`This is for admins.`, `Revocation is for admins.`), the old `400` message for a decision, `404` for an approval of another workspace, `409` for a second decision. A revocation is a `POST` with no body, so it takes no JSON check: `platformRoute` now adds the JSON-only guard only to a route that declares a body.
  2. **Origin check, decided**: a write (`POST`, `PUT`, `PATCH`, `DELETE`) on a route of the shell is refused with `403 FORBIDDEN` "Cross-origin writes are refused." when the browser says it comes from elsewhere: `Sec-Fetch-Site` is `cross-site` or `same-site` (a sibling workspace such as `globex.forgeron.app` is same-site and cross-origin), or, with no `Sec-Fetch-Site: same-origin`, `Origin` is present and is not the workspace's own origin (`null` included). A client that sends neither header (the CLI, a script with a token) is not asked: it has no ambient cookie to abuse, so a Bearer token keeps working from anywhere. The check runs after the 401 and 403 (nobody signed in is a `401`, not a statement about origins) and before the JSON check; it is on every write route through `platformRoute`, and `GET` is untouched.
  3. **Why**: the console API was guarded by two things: a cross-site form cannot send `application/json`, and the session cookie. The JSON rule holds only as long as no route accepts another content type and no CORS header is ever added; an Origin check holds even then, and it costs nothing for the console (same origin) and for the CLI (no header). It is a second lock behind the JSON rule, not a replacement: the JSON rule stays.
  4. **Not the same as before**: any other method on these paths is `405` before anyone is asked who they are; a write from a browser at another origin or site is `403` even for an admin with a valid cookie.
  5. **Tests**: `describeRouteMatrix` now checks the Origin rule on every write route of the shell (refused: other origin, `null`, a sibling workspace, `cross-site`, `same-site`, with `401` first for nobody; let through: the page's own origin, `same-origin`, no header); `platform.test.ts` tests `crossOriginWrite` on its own; `platform/approvals.test.ts` adds the matrix for the six routes (`noBody` for the revocation `POST`); `console-api/workspace.test.ts` keeps the approvals cases and calls the app.
  6. **Left out, on purpose**: token issue and revocation (`/auth/token`, `/auth/token/revoke`), the CLI sign-in (`/auth/cli`) and deploy tokens are not console API routes (they sit under `/auth` and at the workspace origin) and are FOR-154's: the spike's step 7 mounts the CLI's platform routes on the same app. Nothing in `console-api/` is called "rotation".
- **Not verified**: the Origin check was not run against a real browser (the rule is tested on requests built with the headers a browser sends, which a page cannot set); the console was not run against this build; no real D1; the document was not checked with an OpenAPI validator.
- **Applied in**: FOR-153 (approvals, revocations, Origin check); `packages/platform-contract/src` (`approvals.ts`, `revocations.ts`), `apps/gateway/src/platform` (`approvals.ts`, `app.ts`, `route-matrix.ts`, `platform.test.ts`, `approvals.test.ts`), `apps/gateway/src/gateway.ts`.
