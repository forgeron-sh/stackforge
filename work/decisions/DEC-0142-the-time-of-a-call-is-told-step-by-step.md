+++
id = "DEC-0142"
title = "The time of a call is told step by step"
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

Former id: D-142

- **Date**: 13/11/2026 · **Status**: Active · Builds on D-141 (where a tool's database is)
- **Decision**: every answer that came from a tool carries a `Server-Timing` header (`find;dur=12.3, identify;dur=…, seat;dur=…, views;dur=…, forward;dur=…, tool;dur=…, total;dur=…`), made by `apps/gateway/src/dispatch/timing.ts`. `forward` is told apart by what `forwardIdentity` reads (`f.identify`, `f.tool`, `f.library`, `f.access`, `f.secrets`, `f.setup`, `f.manifest`, `f.member`, `f.members`, `f.teams`, `f.connectors`); a step that runs again adds up and is counted (`desc="3 times"`). A call refused before it reaches a tool carries none. Read it in the browser: Network, the call, Timing, Server Timing.
- **Why**: a call of ~1 s with 30 to 60 ms of CPU waits, and nothing said on what. Measured with a tail on the gateway and on the tool's Worker: the tool took ~400 ms (its D1 was an ocean away, D-141, now ~90 ms) and the gateway still adds 600 to 800 ms around it. By reading the code, the gateway resolves the same person three times per call (`canPreview`, the seat count, `forwardIdentity`) and `forwardIdentity` makes about ten reads one after the other: a guess, until this says it.
- **Rejected**: a log line for each call (it would sit in the logs of every install, read by nobody); a sampling profiler (a Worker's clock moves only when it waits, which is what this measures anyway); changing the sequence of reads first (the gain would be a guess).
- **Not done**: what these numbers show is not acted on here: no read is moved, merged or put off. Browsers do not give a page the header of a cross-origin call unless it is exposed; it is read in the developer tools, not by the page.
- **Applied in**: `apps/gateway/src/dispatch/{timing,dispatch,user-secrets}.ts`; `apps/gateway/src/compose.ts`.
