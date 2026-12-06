+++
id = "DEC-0081"
title = "The template catalogue is the tools of the reserved workspace `@templates`; installing one copies its latest version into the workspace, audited, with its approvals pending"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = []
+++

Former id: D-081

- **Date**: 06/11/2026 · **Status**: Active
- **Decision** (FOR-160, `docs/sdk.md` §17; the launch list of templates stays FOR-30):
  1. **Where the catalogue lives**: in the platform D1, as the tools of a workspace named `@templates` (`TEMPLATE_WORKSPACE`; `@` cannot be part of an address, so no real workspace has that name and no workspace's `listTools` returns them). A template is published with the calls a deployment already uses: `createTool`, `recordBuild` (manifest, Worker, migrations, changelog), `storeDocs`, `publishVersion`. Its latest version is the one an installation copies. No new table for the catalogue.
  2. **What "install" creates**: `registry.installTemplate({ workspace, template, actor, via })` (new `templates` module, behind its `public.ts`) writes, in **one `d1.batch`**, the tool (same name as the template: its manifest names it and a deployment token is bound to that name), a copy of the build, its docs, the version under the same number, one pending approval per resource the template asks for (`diffResourceChanges` against nothing, as a first production deployment does), and the audit line. **No environment and no deployment**: nothing runs until the tool is promoted, and production waits for the approvals as it does for any version.
  3. **Why one batch, across tables**: a tool that exists without its approval requests would let a promotion skip them (`assertApproved` only looks at what is recorded). The docs content is copied by SQL (`INSERT … SELECT`) and never read into the Worker.
  4. **Audit**: a new kind `install` (migration `0022_audit_install`, the table rebuilt as in `0014`), `subject` `crm:1.2.0`, `detail` the template and the workspace, `via` set for the MCP.
  5. **Routes** (contract `templates.ts`, handler `platform/templates.ts`, typed-client addresses `listTemplates` and `installTemplate`), both **admin only**: `GET /api/templates` (name, latest version, the resources it asks for: the plan an admin reads before installing) and `POST /api/templates/{name}/install` (`201`; `404` no such template; `409` the workspace has a tool of that name). The actor is the caller; no argument names a person, a role or another workspace, so the install has the caller's rights and nothing more.
- **Rejected**:
  - **Templates read from `templates/` at install time**: the gateway is a Worker with no repository and no build step; a template is source, an install needs a built Worker.
  - **A `templates` table apart from tools and builds**: the same columns again, and a second path to publish, read and migrate a build.
  - **A flag on a tool in each workspace** (a "published as template" bit): it would make every tenant's tool a candidate for every other workspace.
  - **Deploying at install** (an environment, a URL): the install would then need hosting, secrets and the approvals at once. The tool is created in the state a first `forgeron deploy` leaves it, minus the environment; `tool_promote` is the next step.
  - **Calling `createTool`, `recordBuild`, `publishVersion` and `requestApproval` one after the other from the gateway**: a failure in the middle leaves a tool without its approvals (see 3).
  - **A name other than the template's**: the manifest and the deployment token name the tool; renaming would need a rewritten manifest. `forgeron install --name` of §17 is not possible yet.
  - **A cost estimate in the plan**: the plan gives the resources; a cost needs usage data that the platform does not hold (FOR-162).
- **Know**: nothing publishes a template into `@templates` yet: the catalogue is empty on a real install until a script or a route does it with the calls above (the tests do). The templates of `templates/` (FOR-30) are the content, built and published by that step. A template with a newer version than the installed tool's is not an update: updating an installed tool is not in this ticket.
- **Not verified**: no real install; tested on the in-memory D1 and the Hono app, not through the whole gateway or the admin MCP (FOR-161).
- **Applied in**: FOR-160; `packages/registry/src/modules/{templates,audit}`, `packages/platform-contract/src/templates.ts`, `apps/gateway/src/platform/templates.ts`.
