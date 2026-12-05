+++
id = "DEC-0064"
title = "The platform API moves to Hono one route at a time: route objects in `@forgeron/platform-contract`, a Hono shell in the gateway that falls through to the legacy chain"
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

Former id: D-064

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **Carrier**: Hono 4.13.16 with `@hono/zod-openapi` 1.6.3 (zod 4.6.7), as chosen by the spike (`docs/spikes/hono-contract.md`, FOR-139). No GraphQL for the platform API. The hand-written `/auth/*` pages stay as they are.
  2. **The contract is a package**: `packages/platform-contract` holds route objects as plain data (`defineRoute`, a `RouteSpec` type written in the package, so no HTTP library is imported), `ErrorSchema` (`{ error, message? }`, the body of every refusal) and `createClient(fetch, base)`, a typed client derived from the route objects alone (fill the path, the query and a JSON body; the answer is a union told apart by `status`). The console and the CLI use it with their own `fetch`; they never import the gateway, so `apps-do-not-import-each-other` holds, and `hc` is not used. Rule `platform-contract-imports-schemas-only` (case in `scripts/deps-selftest.ts`): the package imports no package of the repository but `manifest`. Its only npm dependency is `zod`; dependency-cruiser leaves `node_modules` out of its graph, so knip enforces that (an import `package.json` does not list fails).
  3. **The shell**: `createGateway` builds one `OpenAPIHono` (`apps/gateway/src/platform/app.ts`) and, for a `/console-api` request, calls it before the hand-written chain with `{ identity }` as its `env`. A path Hono does not own answers 404 with the header `x-forgeron-unmatched`, and the gateway goes on with the chain; with no route nothing changes. Everything that could change an answer for a path Hono does not own is attached to a route (`platformRoute(spec, "member" | "admin")` adds the guards), never to the app: a guard on `*` would refuse a legacy path before the chain saw it. The person is not even looked up for such a path.
  4. **Guards, in the order of the legacy handlers**: 401 `UNAUTHENTICATED` without a person, 403 `FORBIDDEN` "This is for admins." for a member on an admin route, then, on POST, PUT and PATCH, 415 `INVALID` "Send JSON." unless the content type starts with `application/json` (the cross-site guard of the console API besides the session cookie, unchanged; no Origin check is added), then the route's schema: 400 `INVALID` "Invalid input.". `onError` maps the `HTTPException` Hono throws (malformed JSON, wrong media type) to 400 or 415 in that shape; any other error is rethrown, so the Worker's own handler logs and answers 500 as before. Every answer of the app carries `cache-control: no-store`.
  5. **A shared matrix**: `describeRouteMatrix` (`apps/gateway/src/platform/route-matrix.ts`) states the 401, 403, 415 and 400 answers once; each route's test calls it with the route's address, access and invalid bodies.
  6. **Build**: `scripts/build.ts` adds `resolve.mainFields: ["module", "main"]`, because `@asteasolutions/zod-to-openapi` (under `@hono/zod-openapi`) has `module` and `main` but no `exports`, which `platform: "neutral"` does not read: Rolldown left the import external and workerd could not load it. `bundle.test.ts` (workerd) is what catches that again.
  7. **Order**: this is steps 1 to 3 of the spike's migration order. The catalog routes (FOR-151), the read and write routes, the console and CLI clients and the removal of the chain follow, one pull request each.
- **Why**: the 12 hand-written handlers each repeat the path regex, the JSON helper, the guards, the parser and the error mapping; a route object checked against its handler at compile time, a client that fails to compile when the contract changes and an OpenAPI 3.1 document from the same objects replace that. Moving one handler at a time keeps every step shippable and `bun run check` green.
- **Rejected**: Hono RPC (`hc`), which needs the server's app type in the console; `hono-openapi`, which does not check the handler against the contract; a global identity or JSON guard on `*` (it would answer legacy paths); typing the contract with `RouteConfig` from `@hono/zod-openapi` (the package would import an HTTP library, which a client would bundle); GraphQL.
- **Know**: the gateway bundle grows by about 608 KB raw / 114 KB gzip (below); the module is stored in the platform D1 in 20,000-character chunks, so it takes about twice the rows and is reloaded on each binding change. `@hono/zod-openapi` extends zod's prototype for the whole Worker (`extendZodWithOpenApi`), `@forgeron/manifest` schemas included; no side effect was found by the existing tests, but none was looked for beyond them.
- **Not verified**: the bundle was loaded in workerd through Miniflare only, never against a real Cloudflare account or the real D1 (the module size through `platform install` and `loadGatewayCode`, cold start); the shell was tested with a route that exists in tests only, since no real route is served by Hono yet; the console's own bundle with the contract client was not built (the client is imported by nothing yet).
- **Applied in**: FOR-150; `packages/platform-contract`, `apps/gateway/src/platform`, `apps/gateway/src/gateway.ts`, `apps/gateway/scripts/build.ts`, `.dependency-cruiser.cjs`, `scripts/deps-selftest.ts`.
