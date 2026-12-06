+++
id = "DEC-0047"
title = "The console saves the matrix in one request, applied with its audit lines in a single D1 batch"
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

Former id: D-047

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: `PUT /console-api/api/tools/<tool>/access-matrix` takes `{ changes: [{ role, action, allowed: true | false | null }] }` (1 to 500 cells; the single-cell body of D-040 is replaced) and answers with the matrix. `registry.setRoleAccessMany` checks every cell against the manifest first, then writes the cells and one audit line per cell in one `d1.batch`: a bad cell changes nothing. A cell named twice counts once, the last. The console sends the whole draft in one request.
- **Why**: a request that fails part-way left some cells applied (D-040's "not done"); D1 batches are transactions, so the audit lines and the writes cannot disagree.
- **Rejected**: keeping the single-cell body next to the batch one (two shapes to keep right, and nothing else calls it).
- **Applied in**: FOR-43; `apps/gateway/src/console-api/access-matrix.ts`, `packages/registry` (`setRoleAccessMany`), `apps/console/src/access-matrix.tsx`.
