+++
id = "DEC-0110"
title = "The legacy `user_secrets` table is dropped: the registry is the only place a person's secrets live (FOR-172, ticket 7 of the registry)"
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

Former id: D-110

- **Date**: 10/11/2026 · **Status**: Active · last step of D-104
- **Decision**: migration `0028_drop_user_secrets` drops the table. Migration 0027 had copied each row into the registry (secret, version 1 with its own additional data, tool-wide binding), so nothing is read from it any more. Removing a member no longer deletes from it. A platform that is behind 0027 applies 0027 then 0028 in one run: the rows are converted first, then the table goes (a test does exactly this, and the converted value still opens).
- **Why**: a table nobody reads keeps sealed values under a key that D-108's re-sealing does not cover (it would have stayed the one place a previous key was still needed).
- **Departure from the spike**: the spike said "after one release". Done now on the owner's instruction to finish the tickets, on this deduction: the platform has no installed user yet (`migrations.ts`), so no database exists where a release would have shown a conversion problem. **If an install exists that I do not know of, check that its `person_secrets` holds what its `user_secrets` held before it runs 0028.** The migration is not flagged destructive (D-014 guards a tool's data); a rollback recreates the table **empty**.
- **Rejected**: keeping it "just in case" (the spike's point 7); flagging the migration destructive (the platform's own migrations are not applied with that flag, and the data was copied).
- **Not verified**: no real D1 with data from before 0027.
- **Applied in**: `packages/registry/src/modules/secrets/migrations.ts`, `modules/members/store.ts`, `migrations.golden.json`; test `secret-registry.test.ts`.
