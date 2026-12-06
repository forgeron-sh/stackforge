+++
id = "DEC-0010"
title = "One D1 database per tool and per environment"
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

Former id: D-010

- **Date**: 22/10/2026 · **Status**: Active
- **Decision**: each tool receives one D1 database per environment (and per preview), created by `@forgeron/hosting` and bound directly to its Worker. The SDK queries it with Kysely; migrations remain those of `sdk.md` §8.
- **Why**: isolation provided by Cloudflare, limits per tool rather than shared, SQL and migrations preserved. D1 limits (doc of 21/04/2026): 10 GB per database, not extensible; 50,000 databases per account; a database processes one request at a time (about 1,000 requests per second for 1 ms queries); 30-day restore.
- **Rejected**:
  - a single homegrown document database (for everyone or per workspace): shared limits, a query engine to reinvent, isolation relying on our code alone;
  - one SQL database per workspace with tables prefixed by tool: isolation by SQL parsing, fragile;
  - Durable Object SQLite (facets or RPC proxy): only useful with Dynamic Workers.
- **Kept for later**: an optional documents API (`ctx.docs`) on top of the tool's SQLite database, relying on JSON columns (`t.json`).
- **Still open**: the per-action transaction promised by `sdk.md` §6 and §9. D1 seems to offer only atomic batches, with no interactive transaction (to be verified); it may have to be replaced by `ctx.db.batch()`.
- **Applied in**: `sdk.md` §8 and §20, `ARCHITECTURE.md`.
