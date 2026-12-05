+++
id = "DEC-0145"
title = "A call is prepared while its tool is looked up; the directory is read with the manifest"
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

Former id: D-145

- **Date**: 13/11/2026 · **Status**: Active · Builds on D-143, D-144
- **Decision**: three more trips leave the path of a cold call.
  1. **A call that can only go to the tool is prepared while the tool is looked up.** For a method other than `GET`, `HEAD` and `OPTIONS`, and not a WebSocket, the dispatcher starts `forward` before `find`, not after it. A `GET` waits as before: it may be a page, which does not forward. Every check (the tool exists, the channel may be used, the Worker is the workspace's) still comes before the answer of `forward` is used: a refused call sends nothing more than before. What was prepared for a call that is refused is dropped.
  2. **The directory is read with the manifest, not after it.** `forwardIdentity` asks the people, the person's picture and the teams at the same time as the manifest that says whether the tool wants them. A tool this Worker has seen ask for none is not read for; a tool seen before is read for what its manifest last asked; a tool not seen yet (the first call of a Worker) is read for all three. What the manifest of the call does not ask for is dropped, never sent: the hint only decides what is read ahead.
  3. **`currentManifest` is one query** (`currentBuild`): the build production serves, else the one of the latest version. A tool that has only previews (the usual state while it is built) took three trips: production, the versions, the build.
- **Why**: measured on 0.8.1 (`notes`, a preview, cold Worker): `find` 39 ms, then `forward` 102 ms in two waves (`f.manifest` 42, then `f.members`/`f.teams` 48), then the tool 96 ms; 22 reads of D1 for 5.4 ms of SQL in 367 ms waited, about 17 ms a trip.
- **Rejected**: preparing a `GET` (a page would make every read of a call for nothing); reading the directory ahead for every tool every time (a tool that asks for none would pay two reads a call, every ten seconds); keeping the directory's declaration in a column of the environment (a migration, for what the hint gives after one call).
- **Consequences**: on a cold Worker, a tool that asks for no directory pays one read of the members and one of the teams it does not use, once; a call refused on a channel the person may not open has read their secrets and setup for that channel, without sending them.
- **Not verified**: the gain on a real install: read in `Server-Timing` after the update.
- **Applied in**: `apps/gateway/src/dispatch/{dispatch,user-secrets}.ts`; `packages/registry/src/modules/{catalog,access}/store.ts`.
