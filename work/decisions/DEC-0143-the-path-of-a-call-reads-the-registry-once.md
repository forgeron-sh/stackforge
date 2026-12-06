+++
id = "DEC-0143"
title = "The path of a call reads the registry once, together, and remembers it for seconds"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0146"]
+++

Former id: D-143

- **Date**: 13/11/2026 · **Status**: Active · Builds on D-142 (what the time is spent on); amends how often D-039, D-127 and D-137 read the matrix of access
- **Decision**: on the path of a call to a tool (the dispatcher, the pages, the forwarding):
  1. **A request is resolved once.** `caller.identify` keeps its answer for the request (`WeakMap`): the dispatcher, the preview check, the pages and `forwardIdentity` used to resolve the same person three times.
  2. **The reads that do not depend on each other run together**: the person and their permissions, the revocation of a token, the tool's manifest, access, library rule, secrets and setup, then the directory and the connectors in `forwardIdentity`; the identity is asked while the tool is looked up.
  3. **The registry's reads are remembered by the Worker for seconds** (`dispatch/hot-registry.ts`): 5 s for who the person is and what they may do (`findMember`, `platformPermissionsOf`, `isTokenRevoked`, the library rule, `readUserSetup`), 10 s for the tool, its environments, versions, builds, manifest, access matrix and the directory. A write made through this Worker empties the memory before and after it runs, so whoever makes a change sees it at once; another instance of the Worker shows it within the delay. A failure is not kept, a read that is already running is shared, a person's secrets are never kept, and the console and every route that changes something read through the registry that does not remember.
  4. **A build is read without what a call never uses.** `getBuild` takes `omit` (`worker`, `migrations`, `views`, `changelog`): the Worker's code is hundreds of kilobytes that came from D1 with every manifest. `servedBuild` reads an environment's build in one query instead of three, and `currentManifest` uses it.
  5. **Seats and usage are counted after the answer** (`waitUntil`), and a seat already counted by this Worker for the month is not written again.
  6. **What the database costs is told too**: `Server-Timing` carries `d1` (time waited, added up), `d1.sql` (the SQL's own duration, as D1 reports it) and `d1.where` (the region that served, primary or replica); the pages carry the header as well.
- **Why**: D-142 measured a call at 638 ms, of which the tool's Worker took 95 ms and the gateway 543 ms, with `forward` alone at 340 ms. A read of the platform's D1 costs about 10 ms of road, and a call made some twenty of them one after the other: the cost was the number of trips, not the SQL.
- **Rejected**: putting the person's teams and permissions in the signed token (it cuts the reads on a cold Worker too, but the permissions would then apply only when the token expires, a heavier change to D-039, D-127 and D-137 than seconds of memory, and with the memory it buys little); a Durable Object with SQLite for the hot data (reads without a trip, but a second copy of the registry to keep true: not before this is measured); Smart Placement and D1 read replicas (a switch of the account, not of the code: to be tried against the numbers of `d1.where`, not decided here); a longer memory.
- **Consequences**: a person removed from a team, a revoked token or a tool deployed in another instance of the Worker takes up to 5 s (identity) or 10 s (catalog) to be seen on the path of a call. What is cached is shared by reference: nothing on that path may modify what the registry returned.
- **Not verified**: the gain on a real install. It is read in `Server-Timing` before and after; no figure is announced here.
- **Applied in**: `apps/gateway/src/dispatch/{hot-registry,d1-probe,dispatch,user-secrets,timing}.ts`; `apps/gateway/src/identity/authn/caller.ts`; `apps/gateway/src/compose.ts`; `packages/registry/src/modules/{catalog,access,members,teams}/store.ts`.
