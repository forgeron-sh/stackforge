+++
id = "DEC-0091"
title = "A group is not a grantable subject: `access_grant` gives roles to members and cells of the matrix (FOR-165)"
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

Former id: D-091

- **Date**: 09/11/2026 · **Status**: Active
- **Decision**: `access_grant` and `access_revoke` act on a member's workspace roles (`setMemberRoles`) and on the cells of a tool's role × action matrix. There is no `group:<name>` subject, and `docs/sdk.md` §17 no longer promises one.
- **Why**: groups exist only as the identity provider's `groupRoles`, applied once, at a person's first sign-in (D-027). Making them a subject would mean a groups table, memberships kept in step with the provider, and a second path to a role that the audit log and the access matrix must both explain. Nothing asks for it: the matrix already grants an action to a role, and a role is given to people by the provider's mapping or by an administrator.
- **Rejected**: a `groups` registry module with its own route (a second source of truth for who holds a role); resolving the provider's groups at each call (a network call on the path of every request, and the token does not carry them).
- **Revisit when**: a customer needs a group to stay in step with its provider after the first sign-in. That is a sign-in feature (refresh the roles at each sign-in), not a new subject.
- **Applied in**: `docs/sdk.md` §17.
