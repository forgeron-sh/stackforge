+++
id = "DEC-0038"
title = "A new preview's seed is run by the preview's own Worker on its first request; a branch's preview is removed by `DELETE /deploy`"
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

Former id: D-038

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: (1) After migrating a fresh preview database, `deploy` fills it with `DeployOptions.seed` when the caller has one (in-process, as before). Without one (the gateway), `deploy` writes a marker row `pending` in the new database (`_forgeron_seed`, `seed-marker.ts`) and reports `database.pending: true`. The built Worker of a tool with a `db/seed.ts` (`packages/compiler/src/build.ts`) claims the marker on its first request in an isolate (`UPDATE … WHERE status = 'pending'`: one claimant), runs the seed on its own `env.DB`, then sets `done`. A seed that fails sets `failed` with the reason, and the preview answers `500 SEED_FAILED` until it is removed and deployed again (the database may be half filled, so it is never retried on it). A branch that deploys again, or `preview.data: empty`, leaves no marker. Same in both hosting modes. (2) `DELETE /deploy` `{ branch }` with the tool's deployment token removes a preview (`closePreview`: Worker, D1, KV, R2, registry entry); removing one that is already gone succeeds. CI calls it when a branch is merged or deleted. (3) `ensureDispatchNamespace` creates the cloud dispatch namespace if the account lacks it. (4) `preview.data: snapshot` stays refused.
- **Why**: the gateway is a Worker, it does not evaluate a tool's code; and in self-host it only holds a service binding to a new tool Worker after it has redeployed itself (D-029), so it cannot call the Worker during the deployment that creates it. The tool's Worker holds both the seed and the database, so it seeds itself with no coordination, whatever the mode. The first request waits for the seed, so no one sees an empty preview.
- **Rejected**: an internal `/__forgeron/seed` route the gateway calls (unreachable in self-host in the same request, and a path to protect); the gateway evaluating the seed (no `eval` in Workers); seeding from the CLI (the CLI has no access to the remote database for a tool deployed by the gateway). `snapshot` copies production data into a preview: it needs a data-protection decision (sdk.md §3 requires the admin's agreement) before any code.
- **Not done / not verified**: the preview is seeded at its first request, not at deploy; a seed that fails half way leaves the preview unusable until it is replaced; two isolates racing on the first request: the loser may answer before the seed finishes; the marker contract is split between `packages/hosting/src/seed-marker.ts` and the generated Worker entry; `meta.changes` on `.all()` of a real D1 was read in the documentation, not tried; nothing was tried on a real account. Cloud mode against Workers for Platforms: the upload endpoint `PUT /workers/dispatch/namespaces/<ns>/scripts/<name>` with a `metadata` part (`main_module`, `bindings` of type `d1` / `kv_namespace` / `r2_bucket`) and namespace creation `POST /workers/dispatch/namespaces` are confirmed by the Cloudflare documentation (WfP "Bindings", updated 31/10/2026; "Infrastructure as code"), read 03/11/2026. Not confirmed: that a user Worker can be uploaded with its own D1 on a real WfP account (FOR-36 stays a spike), the `keep_bindings` behaviour on a re-upload (the upload always sends every binding), and the queue binding (refused: 501).
- **Applied in**: FOR-46, FOR-69.
