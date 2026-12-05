+++
id = "DEC-0029"
title = "In self-host the gateway is redeployed with `inherit` bindings to add or remove a tool's `TOOL_<WORKER>` binding"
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

Former id: D-029

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: `createSelfHostHosting` takes an optional `gateway` (`createGatewayBindings`, `packages/hosting/src/self-host/gateway-bindings.ts`). After `activate` has deployed a tool Worker it calls `bind(worker)`; `teardown` calls `unbind(worker)` before it deletes the Worker (a service binding to a Worker that is gone cannot be deployed). Each uploads a new gateway version through `POST /workers/workers/<gateway>/versions` and deploys it at 100%. The version lists every binding the gateway has now as `{ type: "inherit", name }`, plus the new `{ type: "service", name: "TOOL_<WORKER>", service: "<worker>" }` (or minus the removed one). A Worker already bound, or an unbinding of a Worker that is not, uploads nothing.
- **What the Cloudflare documentation says** (read 03/11/2026, `workers/observability/errors` "Inherit binding errors (10057)", `workers/platform/infrastructure-as-code`, the 2025-09-03 changelog "new Workers API"): a version is an immutable snapshot of code and bindings, and creating a version never changes what is deployed; the bindings of a version are its own, so a new version that lists only `TOOL_X` would lose `DB`, the plain values and the gateway's secret. An `inherit` binding copies a binding "from an earlier version" without sending its value, which is how a secret survives (its value cannot be read back). Script upload endpoints inherit from "the most recently uploaded version of your Worker. That version is not always the deployed version"; the beta Versions endpoints used here take a `version_id` (an id, a prefix of 8 characters or more, or `"latest"`). An `inherit` that cannot be resolved fails the upload with error 10057, one error per binding, instead of dropping it.
- **How it is tested**: `FakeCloudflare` resolves `inherit` from the most recent earlier version and answers 400 (10057) for an unknown name; `gateway-bindings.test.ts` checks that the secret's value is in the deployed version and never in the upload, that other tools' bindings and the plain values stay, that a second deployment of a bound tool uploads nothing, that the gateway is deployed after the tool and unbound before its deletion, and that an unknown name fails loudly.
- **Why**: no secret to store or read back, no list to keep beside the Cloudflare account; the gateway's own `env` is the list of what it holds.
- **Not done / not verified**: (1) the code of the new gateway version comes from an injected `code()`; where the running gateway gets its own `worker.js` is not decided (the endpoint that returns a deployed script's content was not checked in the documentation), and nothing builds the `gateway` option into the gateway yet (that is `apps/gateway/src/index.ts`, FOR-123). (2) The names come from the gateway's `env` at the time of the call: two tool deployments in flight at once, each started from an `env` that predates the other's binding, can lose one binding (the other one's deployment fails or is retried, and a retry binds again). (3) No `version_id` is sent, so `inherit` copies from the latest uploaded version, which is the deployed one only because the gateway is always uploaded and deployed together; an upload left undeployed by someone else would be the source. (4) `inherit` of an `assets` binding was not checked. (5) Nothing was tried against a real account.
- **Applied in**: FOR-119.
