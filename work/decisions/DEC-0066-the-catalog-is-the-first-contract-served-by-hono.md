+++
id = "DEC-0066"
title = "The catalog is the first contract served by Hono: the OpenAPI document is for signed-in members, the console calls it through a client that bundles no schema"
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

Former id: D-066

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **Catalog routes** (FOR-151, step 4 of the spike's migration order): `GET /api/catalog`, `/api/catalog/<tool>` and `/api/catalog/<tool>/assets/<path>` are route objects in `packages/platform-contract` (`catalog.ts`) that use the manifest's schemas (`CatalogResponseSchema`, `ToolCardSchema`); the gateway serves them from `apps/gateway/src/platform/catalog.ts` and `console-api/catalog.ts` is deleted. Their answers, headers and tests are those of D-061; `gateway-catalog.test.ts` is unchanged and runs through the gateway. The contract now declares the `500` of a `RegistryError` (`{ error: <registry code>, message }`) that the old handler already gave.
  2. **The image route is a plain Hono route** (registered for the document with `openAPIRegistry.registerPath`): `app.openapi` turns `{path}` into a one-segment parameter and an image path has slashes. Its handler is not checked against the contract at compile time; it keeps the old headers (type from an allow list of five, `nosniff`, the CSP, `cross-origin-resource-policy`, `etag`, the cache keyed by `?v=<hash>`) and `HEAD`. The shell's `no-store` is now only a default: it leaves a `cache-control` a route set.
  3. **Other methods are `405`** on the three catalog paths, before anyone is asked who they are, as before (`methodNotAllowed`, registered after the routes). A tool name that is not `[a-z0-9-]+` on the card route is now a `404` with a message from the route, where it used to reach the end of the chain (also `404`).
  4. **`GET /console-api/api/openapi.json`** serves the OpenAPI 3.1 document of what the contract serves (`servers: /console-api`), built once per Worker instance, `no-store`, **for any signed-in member** (anonymous `401`): the same rule as the catalog it describes. It describes the API a member's own console calls, so an anonymous visitor has nothing to gain from it and a public document would only tell a scanner which routes exist. Whether to make it public (for third-party tooling) is left to the owner; making it so is one line in `platform.ts`.
  5. **The console client bundles no schema**: the contract's `./client` entry (`createClient`, `addressOf`) imports no schema and no package of ours. A browser imports the route as a type only (`import type { listCatalogRoute }`) and holds an `Address` (`addressOf<typeof listCatalogRoute>({ method: "get", path: "/api/catalog" })`), which fails to compile when the method or path is not the route's. A route object is its own `Address`, so the gateway and the CLI pass routes. `ResponseSpec` accepts other media types (images); the client reads JSON only.
  6. **The console reads the catalog through `typedClient(fetchJson)`** (`api.ts`): the contract's client over a screen's `fetchJson`, GET only, so a refusal still throws `ApiError` and the tests and the harness keep handing in their own `fetchJson`. The hand-written reading of the answers is gone; the allow-list of image addresses (`ASSET_URL`) and the flattening of a changelog entry to a line stay. The answers are typed, not validated at run time.
- **Measured** (one build each, 04/11/2026): gateway bundle 1,128,800 → 1,133,767 bytes raw, 244,153 → 245,781 gzip (no `node:*`, nothing external); console production bundle (`vite build`, JS and CSS, gzip with Node's default level): 581,973 → 582,149 bytes raw, 180,897 → 181,965 gzip (one more file). Importing the route objects in the console instead of the address cost +94,689 raw / +27,257 gzip in the entry chunk (zod and the manifest schemas), which is why the client entry is separate.
- **Rejected**: the route objects in the browser (the 27 KB above); a public document (see 4); a hand-written `Address` that is not checked against the route.
- **Not verified**: the console was not run against a real gateway (only its tests with the typed client over `fetchJson`, and the production build); the image route and the document were not run in a browser or against a real D1; the document was checked for its paths, methods, statuses and media types, not against an OpenAPI validator.
- **Applied in**: FOR-151; `packages/platform-contract` (`catalog.ts`, `route.ts`, `client.ts`), `apps/gateway/src/platform` (`catalog.ts`, `platform.ts`, `app.ts`), `apps/console/src/api.ts` and `features/portal/catalog.ts`, `docs/archive/console-ux.md`.
