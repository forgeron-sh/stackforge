+++
id = "DEC-0146"
title = "The reads of a call go together; the memory of the registry is checked against a generation"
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

Former id: D-146

- **Date**: 13/11/2026 · **Status**: Active · Builds on D-143, D-144, D-145; amends how long D-143 keeps a read
- **Decision**:
  1. **The reads a call starts in the same turn go to D1 in one `batch`.** The gateway's D1 (`probeD1(env.DB, { together: true })`) holds every `SELECT` asked through `all` until the end of the turn (`setTimeout(0)`), then sends them in one `batch`, one list per call (its `Server-Timing` scope). One read alone is sent as it is. A write, or a `WITH` (it can lead to an `INSERT`), is sent at once. When the batch fails, each read is asked again alone, so a failing read fails only its own caller. Nothing in the registry changes: its reads already ran together (D-143 to D-145), and each one cost a trip; they now share one.
  2. **The memory of the registry is checked against a generation.** A table `registry_generation` (migration `0044_registry_generation`) holds one number. Every write made through the gateway (`tracked`) raises it after it runs, failed or not. A read kept in memory is used as it is for the seconds of D-143 (5 s identity, 10 s catalog). Past them it is still used, for up to 5 minutes, if the generation it was read under is still the current one. That generation is one small read, made at most once a second, trusted from when it was asked, and sent with the other reads of the turn. Where the generation cannot be read (a database before the migration), nothing is kept past the seconds of D-143.
  3. **What is done after the answer is not told in `Server-Timing`**: the seat and the usage run outside the call's counters. `d1` now says `<trips> trips, <statements> statements`: a batch is one trip.
  4. **`ensureBuiltInTeams` is not a write for the memory.** `listTeams` asks it at each read; it writes only the first time a workspace is read, and `listTeams` reads again after it. Treated as a write, it emptied the memory at every read of the teams.
- **Why**: measured on 0.8.3 (`notes`, a preview, cold Worker): 92 ms in all, of which `forward` 69 ms (`f.identify` 27, then seven reads together 34 to 42 ms each) and the tool 23 ms; 20 reads for 4.2 ms of SQL and 604 ms of waiting added up. Reads started together waited about 30 ms each, not 17: they were not served side by side. In the gateway's tests, a cold call now makes 2 trips (19 statements: the person and the tool, then everything the forwarding needs) and a warm one 1 trip (the person's secrets).
- **Rejected**: **a KV for the registry's reads.** Checked in Cloudflare's documentation on 13/11/2026 ("How KV works", last updated 21/04/2026; "Read key-value pairs", 22/06/2026): KV is eventually consistent, a write may take "60 seconds or more" to be seen elsewhere, a read is cached in a location for `cacheTtl` (30 s at least), and the documentation gives no latency in milliseconds. A revoked token or a person removed from a team would be seen at different times in different places. The generation gives exact invalidation for one small read, which goes with the others. **SQLite triggers to raise the generation**: they would see every write, whatever its path, but D1's documentation (SQL statements, 21/04/2026) neither lists nor refuses `CREATE TRIGGER`; a migration that D1 refused would stop the platform's update. **A Durable Object as a cache**: a call to it is a trip, as one to D1 is (D1 runs in one); what it would gain is what the batch gains.
- **Not done**: **the directory given on demand.** The members and the teams travel in a header at every call to a tool that asked for them (D-131); the runtime could ask the gateway when an action reads them. It needs a release of the runtime and every tool built again, and it does not shorten the path of a call: its reads already go in the same batch as the others. To do when a workspace is large enough for the header to weigh. **One trip on a cold call**: the reads of the forwarding need the tool's id and the person's teams, which the first batch brings; reading them by name would need a second version of each read.
- **Consequences**: a change made outside the gateway's registry (a script on the D1, a migration) does not raise the generation: it is seen after 5 minutes at most, or at the next deployment of the gateway. A write through the gateway costs one more trip (the generation). A batch counts as one query of D1's limit per invocation.
- **Not verified**: the gain on a real install: read in `Server-Timing` after the update.
- **Applied in**: `apps/gateway/src/dispatch/{d1-probe,hot-registry,dispatch}.ts`; `apps/gateway/src/compose.ts`; `packages/registry/src/{registry,root-migrations}.ts`.
