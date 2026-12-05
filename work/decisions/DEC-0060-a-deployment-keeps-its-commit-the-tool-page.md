+++
id = "DEC-0060"
title = "A deployment keeps its commit; the tool page reads branches, versions and activity from three console routes; promote and rollback take a reason"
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

Former id: D-060

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **A deployment records the commit it was built from.** Registry migration `0020_deployment_commit` adds three nullable columns to `deployments` (`commit_sha`, `commit_message`, `commit_author`); an installed platform at 0019 upgrades without touching its rows (they have no commit). `POST /deploy` takes an optional `commit: { sha, message?, author? }` (hex sha of 7 to 64 characters, the message cut to its first line and 200 characters, the author to 100); anything else is a 400. `forgeron deploy` sends it: the sha CI gives (`GITHUB_SHA`) or the checkout's `git log -1`, with the subject and author when they are the checkout's. It is best effort: no git, no commit, the deployment goes on.
  2. **Three routes serve the tool page**, for an admin or a developer (a member without either gets 403; an anonymous caller 401): `GET /api/tools/<tool>/branches` (production and one row per preview: version, commit, who, when, address, migrations applied and the last one, the latest five deployments; `rollbackTo` on production), `GET /api/tools/<tool>/versions` (newest first: where it is served, its changelog, the version published before it, and the manifest changes compared with that one with `diffManifests`, so the changelog "compared with the previous version" of FOR-50 is the author's words plus what the manifest says) and `GET /api/tools/<tool>/activity` (the tool's audit lines, `detail` not sent). `GET /api/tools` gains `summary` (the manifest's description: the production version's, else the latest) and `lastDeployment`. A rollback or a promotion has no commit of its own: its row shows the commit of the deployment that published that version.
  3. **Promote and Roll back call the platform's own routes** with the person's session (`POST /promote`, `POST /rollback`), not `/console-api`: the rules (changelog, approvals, migrations) stay in one place. Both take an optional `reason` (a text of 500 characters at most), written in the audit line's `detail`. The dialog shows the from and to versions, the changelog entries and the impact of the version that goes live (promote) or leaves (roll back), the reason, and says that migrations are not rolled back; a refusal of the platform (a missing changelog entry, an approval awaiting) is shown in the dialog.
  4. **Close preview from the console**: `DELETE /deploy` also accepts an administrator's session, with the tool in the body (CI keeps using the tool's deployment token, whose tool is never the body's). The console asks for the branch name to be typed.
  5. **Status**: a deployment that fails leaves no row, so the API answers `ready` for everything it lists; the screens draw `building` and `failed` (and filter on them) for when the platform records a state.
  6. **The tools list and the tool page are the `features/tools` feature**: the list (table or grid, remembered in `localStorage`, search by name and summary), the page (header and the tabs of the registry) and its tabs Branches, Versions and Activity, plus Access and Secrets moved there from the old `tools-page.tsx`. A tool has no icon in its manifest: a square with its initials stands in. The tabs are `adminOnly` because the shell hands pages `ws.person.admin` only; developers can read the routes (CLI, MCP) but do not see the tabs until the shell exposes roles.
- **Why**: the list showed a version per environment and nothing about who or what: with one preview per branch (D-055) an admin needs to see each branch, its commit and its author, and to promote or roll back knowing what changes.
- **Rejected**: a `reason` kept apart from the audit line (a second table for one text); recording failed builds to have a real `failed` state (a different feature: the deployment is synchronous and says why it failed); having the console build its own promote routes under `/console-api` (a second copy of the changelog and approval rules).
- **Know**: the address of a version of a preview is the environment's current one; `Roll back` on production puts back the version it served before the current one, so two rollbacks in a row swap two versions (D-055's `previousVersion`). The impact shown for a promotion is the declared one of the version, else the one found by comparing manifests; the platform checks it again.
- **Not verified**: the screens were seen against the in-memory harness only, not a real workspace; migration 0020 ran on an in-memory D1 at 0019 with rows (`remove-pilot.test.ts`), not on the real installed D1 (add three columns, no table rebuild).
- **Applied in**: FOR-130; `packages/registry` (`0020_deployment_commit`, `registry.ts`, `deploy.ts`), `apps/gateway` (`console-api/tool-pages.ts`, `tools.ts`, `deploy/deploy.ts`, `deploy/promote.ts`), `apps/cli` (`commands/deploy.ts`), `apps/console/src/features/tools`.
