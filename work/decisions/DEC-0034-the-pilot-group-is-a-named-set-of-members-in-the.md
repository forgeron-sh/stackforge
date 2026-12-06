+++
id = "DEC-0034"
title = "The pilot group is a named set of members in the registry, edited through the console API; the pilot version is served to it"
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

Former id: D-034

- **Date**: 03/11/2026 · **Status**: Replaced by D-055
- **Decision**: a group is a name (`[a-z0-9-]`, up to 40) in a workspace and a set of its members (D-027): table `group_members (workspace, group_name, member_id)` (migration 0011, deleted with the member). The pilot environment of a tool carries the name (`pilot_group`, set by `deploy --env pilot --group` or `promote --to pilot --group`). The dispatcher gives its `inPilot` hook the group of the tool's pilot; the gateway answers yes when the caller, identified as for seats (session or tool token, D-024), is a member of that group. Anonymous callers, a pilot with no group, and a gateway with no identity get production. The group's members are read at each call, so a change is effective at once. The console API (admins only): `GET /api/groups`, `PUT /api/groups/<name> {members: [email…]}` (replaces the members; every email must be a member of the workspace, or `400 UNKNOWN_MEMBER` and nothing is written) and `GET /api/members`.
- **Why**: D-027 already stores members; groups of the SSO provider would tie the pilot to one provider and need a claim the sign-in does not read yet. Emails are what an administrator knows; ids stay internal.
- **Rejected**: a group per tool (one group serves several tools' pilots); storing the group in the token (stale until expiry, D-015).
- **Later**: emails, domains or groups from the SSO claims as a second source of members; a console screen over the groups API.
- **Applied in**: `packages/registry` (`0011_group_members`, `setGroupMembers`, `isGroupMember`, `listGroups`); `apps/gateway/src/dispatch`, `console-api/groups.ts`, `gateway.ts`. Replaces the "`inPilot`: not done" of D-027. FOR-57.
