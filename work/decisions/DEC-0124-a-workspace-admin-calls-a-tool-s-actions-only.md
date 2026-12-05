+++
id = "DEC-0124"
title = "A workspace admin calls a tool's actions only through the tool's roles; the card tells them how to give one"
status = "superseded"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = "DEC-0127"
amended_by = []
+++

Former id: D-124

- **Date**: 12/11/2026 · **Status**: Replaced by D-127 (the admin's access comes from the tool's mapping, `admin` gets every permission by default; the card no longer tells an admin to give themselves a tool's role) · Completes D-039 (the matrix) and D-061 (the catalog)
- **Decision**:
  1. **No implicit access.** The workspace's `admin` role administers: it deploys, promotes, approves, edits the matrix and the members. It does not call a tool's actions by itself. At call time the runtime's one check (`mayAccess`) reads the person's roles and the matrix, and `admin` is a role like any other there: it opens an action only if the tool declares a role named `admin`, or the matrix allows it. The catalog card (`findCard`, `listCatalog`) uses the same check, so it says `requestable` to an admin with no role of the tool, and the runtime refuses that admin's call.
  2. **The card says what an admin can do about it.** On the tool's Overview, an admin whose roles open nothing is told that being an admin manages the tool and does not use it, and to give themselves one of the roles that open it in Members, or to change what each role may call in the Access tab. Only a person who is not an admin is told to ask an admin.
- **Why**: the card was right and its words were wrong: it told the only person who can grant the role to ask for it. Giving admins every action of every tool would open data and side effects (writes, deletions, a connector acting as the person) that a tool's author scoped to a role, on MCP, API, CLI and Web alike; D-023's rule (the workspace roles are enforced identically on every interface) would gain an exception no audit line shows.
- **Rejected**: an implicit grant to `admin` in `mayAccess` (an elevation the tool's author did not declare); a card that says `granted` while the runtime refuses (the two must agree).
- **Not done**: the library sheet (`/library/<tool>`) does not show roles or access, so it has nothing to change; an admin who adds a tool there without a role of it is refused at the first call, with the runtime's words.
- **Applied in**: `apps/console/src/features/portal/tool-card.tsx`; `packages/registry/src/catalog.test.ts`; `docs/archive/console-ux.md` (Catalog API).
