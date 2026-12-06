+++
id = "DEC-0022"
title = "D1 only for now; a Postgres option through Hyperdrive is not offered"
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

Former id: D-022

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: the only database engine is D1 (`resources.db.engine` is the literal `d1`). A Postgres option through Hyperdrive is not offered in the first versions.
- **Why**: D-010, D-012 (atomic batch) and D-014 (migrations as SQL batches) are all written for D1; a second path doubles the migration, test and seed surface for a need no customer has expressed.
- **Rejected**: D1 and Postgres from the start.
- **Revisit when**: a customer brings an existing Postgres and the SDK database API is not yet frozen (the deadline given by the ticket).
- **Decided by**: delegated on 03/11/2026; revisable.
- **Applied in**: FOR-15 closed.
