+++
id = "DEC-0021"
title = "Pilot and production share one database, with a strict compatibility check at deployment"
status = "superseded"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = "DEC-0055"
amended_by = []
+++

Former id: D-021

- **Date**: 03/11/2026 · **Status**: Replaced by D-055
- **Decision**: the pilot and production environments of a tool use the same D1 database. A version served to the pilot cannot ship a migration that is incompatible with the version currently in production; the check happens at deployment (`sdk.md` §8, point 5).
- **Why**: it is the current design, and the only one under which the pilot group sees real data, which is the point of a pilot. A separate pilot database would test against data that is not the real one.
- **Rejected**: a separate pilot database (kept as a possible later option if tools need destructive pilots; trade-offs were never specified).
- **Not done**: the compatibility check itself is not implemented (FOR-48 explicitly leaves it out).
- **Decided by**: delegated on 03/11/2026; revisable.
- **Applied in**: FOR-58 closed; `sdk.md` §8, §20.
