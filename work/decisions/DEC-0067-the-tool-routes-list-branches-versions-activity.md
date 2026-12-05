+++
id = "DEC-0067"
title = "The tool routes (list, branches, versions, activity, manifest) are served by Hono; a developer access level with a per-route 403 message"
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

Former id: D-067

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **First of the read routes** (FOR-152, step 5 of the spike's migration order): `GET /api/tools` (any signed-in member) and `GET /api/tools/<tool>/{branches,versions,activity,manifest}` (admins and developers) are route objects in `packages/platform-contract` (`tools.ts`) and served from `apps/gateway/src/platform/tools.ts`. `console-api/manifest.ts` and the handlers of `tools.ts` and `tool-pages.ts` are deleted; what they computed stays (`listTools`, shared with the admin MCP, and `branches`, `versionsOf`, `activityOf`). The answers are the same JSON; the handlers are checked against the declared answers at compile time.
  2. **Access `developer`** in the shell (`platformRoute(spec, "developer", forbidden?)`): 403 for anyone who is neither an admin nor a developer. The message of the 403 is a per-route option because the old handlers worded it differently (`This is for admins and developers.` for the tool page, `The manifest is for developers and admins.` for the manifest); `describeRouteMatrix` takes it as `forbidden`, and checks that an admin who is not a developer gets in.
  3. **Unchanged on purpose**: the order (401, 403, then 404 for an unknown tool, so a plain member is never told whether a tool exists), `?limit=` on the activity route read leniently (anything but a positive integer is 50, at most 200; the contract types it as a string for that reason, no 400), the 405 on any other method (before anyone is asked who they are), the manifest's `404 NO_MANIFEST`.
  4. **The tests are the old ones**, now calling the app through `platformCaller` (`platform/test-app.ts`): `tools.test.ts`, `tool-pages.test.ts` and `manifest.test.ts` keep their cases; `platform/tools.test.ts` adds the shared matrix for the five routes.
- **Why**: one handler per pull request keeps each step reviewable (FOR-152); the tool page and the manifest are the first routes with a role other than admin, so the access level had to exist before the next ones.
- **Not verified**: the console was not run against this build (it reads these routes through its own `fetchJson`; moving it to the typed client is a later step); the new contract schemas for these answers were written from the builders' types, and `manifest` is typed as a free record (the manifest schema has refinements the OpenAPI generator may not accept): the document was not checked with an OpenAPI validator.
- **Applied in**: FOR-152 (tools); `packages/platform-contract/src/tools.ts`, `apps/gateway/src/platform` (`tools.ts`, `app.ts`, `route-matrix.ts`, `test-app.ts`), `apps/gateway/src/console-api` (`tools.ts`, `tool-pages.ts`).
