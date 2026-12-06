+++
id = "DEC-0032"
title = "The gateway keeps its own code in the platform D1, and `platform install` carries the tool bindings over"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0052"]
+++

Former id: D-032

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: (1) `platform install` stores `worker.js` in the platform D1 (`gateway_code`, migration 0010, in chunks) and sets the plain binding `GATEWAY_WORKER` (the gateway's own name). The gateway's self-host hosting (`gatewayBindingsOf`, `apps/gateway/src/gateway.ts`) builds `createGatewayBindings` (D-029) from them: on `POST /deploy` it uploads a new version of itself from that code, `inherit`ing every key of its own `env`, adds the `TOOL_<WORKER>` service binding and deploys it; `teardown` removes it; a Worker already in `env` uploads nothing. (2) A re-run of the install reads the registry's `environments`, derives each `TOOL_<WORKER>` and sends it as `inherit`; if Cloudflare answers 10057 for one (an environment registered but never bound) the install retries without it and names it.
- **Why**: a version cannot be uploaded without code, and the Cloudflare documentation read on 03/11/2026 gives no way to read the bindings of a version back; the code of the deployed script is reachable at `GET .../workers/scripts/<name>/content/v2` (path confirmed in the API reference, response format and version served not), so the code is kept where the gateway can read it with certainty. The registry already holds the list of environments, so it is the list of bindings to keep.
- **Rejected**: reading the script back from Cloudflare (format unverified); storing the code in a secret or plain binding (size limit); an install that drops the tool bindings (tools unreachable after each install).
- **Not done / not verified**: the assets were meant to be kept with `keep_assets: true`: the real API refused it on the first real install ("Assets cannot be inherited between versions using keep_assets"), see D-052; `Object.keys(env)` is the list of bindings (workerd's `env` enumerates them, not checked); two tool deployments at the same moment can lose a binding; a gateway installed before this change has no stored code until the install is run again; nothing was tried on a real account.
- **Applied in**: FOR-119.
