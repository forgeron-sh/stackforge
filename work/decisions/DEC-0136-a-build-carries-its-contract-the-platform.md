+++
id = "DEC-0136"
title = "A build carries its contract; the platform refuses what it cannot run"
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

Former id: D-136

- **Date**: 13/11/2026 · **Status**: Active · Builds on D-115 (bundles), D-116 (marketplaces), D-123 (the gateway knows its release)
- **Decision**:
  1. **A contract number** is the shape of the manifest and of what the runtime offers a tool. `forgeron build` stamps `manifest.forgeron = { contract, sdk }` (the contract of the `@forgeron/sdk` it resolved, and its version). A manifest without it is contract 1.
  2. **A register** (`CONTRACTS` in `@forgeron/manifest`, `compat.ts`) has one line per contract: the SDK versions that stamp it, its status (`supported`, `deprecated` with a `sunset`, `removed` with `removedIn`) and what it brought. Lines are never edited away; a contract only goes supported, deprecated, removed, and a new one is appended whenever a platform of the previous contract could not read the new manifest. `docs/compatibility.md` says when.
  3. **One check, before anything else** (`checkContract`), on the raw manifest, so that a manifest this platform cannot parse still gets a reason. A tool **ahead** of the platform and a **removed** contract are refused; a **deprecated** one is accepted with a warning. The check is in `POST /deploy` (422 `INCOMPATIBLE`, so CI shows it), the marketplace sync (the tool shows its reason in the index instead of "the manifest is not valid") and `deployBuild` (a rollback, a channel update: the reason is the "waiting" message).
- **Why**: a tool installed from a repository built with an SDK newer than the gateway was rejected by the strict manifest schema with no explanation, and nobody could tell the tool was ahead.
- **Rejected**: comparing SDK versions (most releases change nothing a platform reads, so they would refuse working tools); a `requires` range written by the author (it can be wrong, the SDK knows); a lenient schema that ignores unknown fields (the tool would run without the feature it needs).
- **Not done**: the gateway does not yet publish its contract (`GET /compat`) for `forgeron deploy` and the console to warn before the push; the console does not show the warnings of a deprecated contract; a gateway released before this decision still rejects any manifest that has `forgeron` (it cannot be fixed afterwards: update it).
- **Applied in**: `packages/manifest/src/{compat,schema}.ts`; `packages/compiler/src/{build,manifest}.ts`; `packages/registry/src/{deploy,kernel/errors}.ts`; `apps/gateway/src/{deploy/deploy,deploy/rollback,marketplace/sync}.ts`.
