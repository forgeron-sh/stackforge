+++
id = "DEC-0052"
title = "The gateway uploads the console assets again with each new version of itself, from the platform D1"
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

Former id: D-052

- **Date**: 03/11/2026 · **Status**: Active (corrects D-032)
- **Decision**: (1) `platform install` stores the console files (path, hash, size, type, base64 content, in chunks of 20,000 characters) in the platform D1 (`gateway_assets`, migration 0018, `packages/registry/src/gateway-assets.ts`), in the same step as `gateway_code`. (2) `createGatewayBindings` takes an `assets()` hook instead of `keepAssets`; with it, each version upload first runs `uploadAssets` (assets upload session with the manifest, buckets only for the files Cloudflare lacks, completion token) and carries `assets: { jwt, config }` and an `assets` binding `ASSETS` (declared, not inherited); `keep_assets` is never sent. `uploadAssets` and the routing `config` (`GATEWAY_ASSETS_CONFIG`) live in `packages/hosting/src/self-host/assets.ts`, shared by the CLI and the gateway; `readAssets` stays in the CLI. (3) The gateway wires the hook only when it has an `ASSETS` binding; with nothing stored it fails with "run `forgeron platform install` again". The assets are read only when a tool is bound. (4) `FakeCloudflare` refuses `keep_assets` with Cloudflare's own message and refuses a version upload without `assets.jwt` for a Worker that has assets.
- **Why**: the real API answered 400 to `keep_assets` on the versions endpoint, so no tool could be deployed to a gateway serving the console. Cloudflare may drop files nobody references, so the manifest alone is not enough: the contents are kept.
- **Rejected**: the manifest alone (an empty bucket list is only answered while Cloudflare still holds the files); fetching the files from the console build at deploy time (the gateway has no access to it); a Worker-side asset binding fetch (assets of the running version cannot be listed).
- **Not verified**: a real install; the size of a real console in D1 (rows are chunked, but the number of statements in the single batch of `platform install` is not tried against D1's limits); the `assets` binding declared by name in a version upload by the gateway.
- **Know**: a gateway installed before this change has no stored assets until `platform install --console <dir>` is run again.
- **Applied in**: FOR-127.
