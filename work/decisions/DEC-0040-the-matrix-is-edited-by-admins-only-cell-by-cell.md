+++
id = "DEC-0040"
title = "The matrix is edited by admins only, cell by cell, and every edit is audited"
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

Former id: D-040

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: `GET` and `PUT /console-api/api/tools/<tool>/access-matrix` are for the workspace's `admin` role (D-023). `PUT` takes `{ role, action, allowed }`, `allowed` being `true`, `false`, or `null` to give the cell back to the manifest's levels; it answers with the matrix. The registry writes the edit and an audit line (`kind: "access"`, subject `role:action`, detail `{ role, action, from, to }`, the admin as actor) in one batch (migration `0014_audit_access`, which rebuilds `audit_log` because SQLite cannot change a CHECK). The console drafts flips on the screen, marks each cell whose applied value differs from the manifest's default, and sends the drafted cells on Save, a cell back at its default as `null`.
- **Why**: a refused-by-default governance surface must not be writable by developers (D-023); the audit line and the write cannot disagree when they share a batch.
- **Rejected**: a whole-matrix replace (two admins editing different cells would overwrite each other); keeping an override equal to the default (it would hide a later change of the manifest's level).
- **Not done**: the admin MCP has no matrix tool. (Cell-by-cell Save and the single-cell body are replaced by D-047; views are in the matrix by D-043.)
- **Applied in**: FOR-43; `apps/gateway/src/console-api/access-matrix.ts`, `apps/console/src/access-matrix.tsx`, `packages/registry` (`0014_audit_access`).
