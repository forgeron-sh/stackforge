+++
id = "DEC-0137"
title = "No roles: teams, `everyone`, and one permission engine"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0143"]
+++

Former id: D-137

- **Date**: 13/11/2026 · **Status**: Active · Replaces D-127's workspace roles, D-128 point 5 and D-132 point 2 · Keeps D-127's tool permissions, profiles and exceptions · Detailed shape: [`spikes/teams-permissions.md`](../../docs/spikes/teams-permissions.md)
- **Decision**:
  1. **No roles.** A person is in **teams** (any number); every person is part of **everyone**. A grant names a **subject**: `everyone` or `team:<id>`. The words role, `admin`/`member` roles, `team-<id>` and `minRole` leave the code, the API, the console and the docs.
  2. **Two built-in teams** in every workspace: `admin`, which holds every platform permission now and to come (`*`, locked, never empty), and `developer` (build, deploy and publish tools; editable). Neither can be deleted. Admins create any other team.
  3. **Platform permissions** are atomic (`tools:read`, `tools:write`, `tools:publish`, `tools:approve`, `tools:data`, `tools:secrets`, `tools:delete`, `access:read/write`, `members:read/write`, `teams:write`, `marketplace:read/write`, `settings:read/write`, `audit:read`, `usage:read`); a write implies its read. A team is given some; a person holds the union of their teams'. Every platform route, the admin MCP's tools, the console's navigation and buttons read them.
  4. **One engine**, the new package `@forgeron/permissions` (a leaf, published with the others because the manifest reads it): subjects, the catalog, implication, the union, and the rule against escalation: **nobody gives what they do not hold** (changing a team's permissions or members needs every permission the team has, before and after). `@forgeron/manifest` applies the same subjects to a tool's own access.
  5. **A tool's access is given to subjects.** The Access tab has a row for **Everyone** and one per team, by name: no access, a profile, custom permissions, or all; exceptions by action as before. A new tool gets `team:admin` → all and `everyone` → its default profile. Availability and pilot channels name teams.
  6. **The manifest key is `profiles`.** A stored build with `roles` is read as profiles, and the header sent to a Worker carries the subjects under `roles` too, so tools deployed before D-137 keep working without a new version; each legacy reader is one function marked `legacy (D-137)`.
  7. **Migration** (one-way): `admin` and `developer` holders join the built-in teams, any other role becomes a team of the same name with its members, `member` becomes `everyone`, `team-<id>` becomes `team:<id>`, in grants, exceptions, availability, invitations, the join-by-domain setting and the identity provider's group mapping.
- **Why**: roles and teams were two ways to say "a group of people", with two screens and a computed `member` role; a person in several groups is the normal case. Teams are the one group; permissions say what a group may do on Forgeron, profiles what it may do in a tool.
- **Rejected**: keeping roles beside teams (two vocabularies for one thing); an `admin` flag on a person (it would be the role again, and could not be split); coarse permissions per page (a manager who invites people would also change the sign-in); letting a team manager give any permission (anyone with `teams:write` could make themselves admin). 8. **A new contract (3).** The manifest's key changes (`profiles`) and the wire carries subjects, which a platform of contract 2 cannot read: `CONTRACTS` gains contract 3 (D-136), stamped by the SDK that ships this decision. Builds of contracts 1 and 2 keep running (the migration rewrites stored builds; the legacy readers cover the rest).
- **Not done**: nested teams; the identity provider's groups fill teams only at the first sign-in, as roles did.
