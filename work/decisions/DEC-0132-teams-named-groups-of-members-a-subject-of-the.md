+++
id = "DEC-0132"
title = "Teams: named groups of members, a subject of the access matrix, readable by tools"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0137"]
+++

Former id: D-132

- **Date**: 12/11/2026 · **Status**: Active, point 2 replaced by D-137 (a team is the subject `team:<id>`, not a role; teams carry platform permissions) · Builds on D-127 (the matrix is keyed by role) and D-131 (`ctx.directory`)
- **Decision**:
  1. **A team** is a named group of the workspace's members: an address (`product`, chosen once, 2 to 34 lower case letters, digits and `-`), a name, a description and its members. Tables `teams` and `team_members` (migration `0039_teams`); only members of the workspace can be in one, and a removed member leaves their teams. Console API `GET /api/teams` (anyone signed in), `POST`, `PATCH /api/teams/{id}` (name, description, replace the members) and `DELETE` (admins), each audited. Console page **Administration, Teams**.
  2. **A team is a role in the matrix.** In a tool's Access tab and in the mapping of D-127, a team is the subject `team-<id>`: the same profile, the same per-action exceptions, no second path. The gateway gives a call the person's workspace roles **and** the `team-<id>` of their teams, so access is the union. A workspace role cannot be named `team-…`, and deleting a team deletes its rows of the mapping and exceptions. `ctx.user.roles` therefore lists `team-<id>` entries.
  3. **Tools read teams with `resources.directory.teams`** (D-131): `ctx.directory.teams({ mine? })`, `team(id)`, `inTeam(id)`, `members({ team })`, `ctx.user.teams` and each member's `teams`. A tool that did not ask gets none, not even the caller's own team ids.
  4. **A tool's team space is the tool's rule**: the platform tells which teams the caller is in; a tool that scopes data to a team (`team_id` on its rows) checks `ctx.directory.inTeam(...)` in the action. It cannot read another team's rows by accident because the action filters, and an action that forgets to is a bug of the tool, as for any scoping.
  5. **Local and tests**: `forgeron dev` reads `teams` of `.forgeron/local/directory.json`; `createTestTool({ directory: { members, teams } })`.
- **Why**: companies organise by team, not only by role; giving access to "Product" is one decision, not a role to invent and keep in sync. Reusing the matrix key keeps one mechanism for access.
- **Rejected**: a second kind of subject beside roles (every reader of the matrix and the mapping would need two paths); making a team a role members hold (it would show in Members, and the identity provider's group mapping would collide); tools reading teams by default (an enterprise tool sees what it asked for).
- **Not done**: no nested teams, no team owner or lead; the identity provider's groups do not fill teams (D-127's group mapping gives roles); the Access tab shows `team-<id>` rather than the team's name; the admin MCP and the CLI do not manage teams.
- **Applied in**: `packages/registry/src/modules/teams/`, `migrations.ts` and `migrations.golden.json`, `modules/members/store.ts`; `packages/platform-contract/src/{teams,addresses,index}.ts`; `apps/gateway/src/platform/teams.ts`, `dispatch/user-secrets.ts`; `apps/console/src/features/admin/pages/teams.tsx`, `features/tools/tabs/access-tab.tsx`, `mock/install.ts`.
