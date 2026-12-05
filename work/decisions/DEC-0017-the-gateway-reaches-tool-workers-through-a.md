+++
id = "DEC-0017"
title = "The gateway reaches tool Workers through a dispatch namespace in cloud, `TOOL_<WORKER>` bindings in self-host"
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

Former id: D-017

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: the dispatcher asks for a Worker by name (`<workspace>--<tool>--production|pilot|pr-<n>`); `createGateway` finds it in the mode it runs in. With a `DISPATCHER` binding (a dispatch namespace, cloud), it calls `DISPATCHER.get(name)`; a script that no longer exists makes the Fetcher throw "Worker not found", which answers 502 like a missing binding. Without it (self-host), the Worker is the service binding named `TOOL_<NAME IN UPPER CASE, - → _>`: `acme--crm--production` is `TOOL_ACME__CRM__PRODUCTION`. Only a value that can `fetch` is taken for a tool, and no other binding (`DB`, `BASE_DOMAIN`) can match a name that starts with `TOOL_`.
- **Why**: `sdk.md` §7, "Routing on Cloudflare"; D-009. Worker names are `[a-z0-9-]`, so the binding name is one to one with the Worker name, and the existing check that a Worker belongs to the workspace and the tool still holds in both modes.
- **Rejected**: one binding name per tool in the registry (state to keep in sync with the gateway's configuration); falling back from the namespace to a binding (two ways in for one Worker).
- **Not done**: the `dispatch_namespaces` entry of `wrangler.jsonc` (the namespace name is the account's, left as a comment); redeploying the gateway with a new binding when a tool is created in self-host (hosting; see D-029 for the hosting side); custom domains.
- **Applied in**: `apps/gateway/src/dispatch/targets.ts`, `apps/gateway/src/gateway.ts`.
