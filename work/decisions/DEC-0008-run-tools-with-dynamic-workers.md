+++
id = "DEC-0008"
title = "Run tools with Dynamic Workers"
status = "superseded"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = "DEC-0009"
amended_by = []
+++

Former id: D-008

- **Date**: 22/10/2026 · **Status**: Replaced by D-009
- **Decision**: the gateway loads each tool with the Worker Loader binding (`env.LOADER.get("<workspace>/<tool>@<build>", …)`).
- **Why**: works entirely locally. Trial of 22/10/2026 (wrangler 4.151.2): loading by build identifier, new code served without redeploying, per-tool database through an RPC binding, restricted `env`, filtered outbound network, SQLite through a Durable Object Facet. Only the CPU limit is not enforced locally.
- **Why replaced**: a dynamic Worker receives no D1, KV or R2 directly, only RPC bindings provided by the gateway. A homegrown data proxy would have been needed, and tools would not have run as ordinary Workers. See D-009 and D-010.
