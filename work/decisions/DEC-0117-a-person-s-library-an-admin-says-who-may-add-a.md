+++
id = "DEC-0117"
title = "A person's library: an admin says who may add a tool, a person adds it, gives its setup and removes it; a tool with a rule is reached only from a library"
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

Former id: D-117

- **Date**: 10/11/2026 · **Status**: Active
- **Decision**:
  1. **Availability** (`tool_availability`, migration `0031`, new registry module `library`): per tool, `nobody`, `everyone`, `roles` (workspace roles) or `people` (member ids). An admin always may add a tool, to try it. A tool installed from a catalogue or a marketplace starts at `nobody`, written in the install's batch (D-081, D-116).
  2. **A library** (`person_tools`): the tools a person added. Adding one is audited (`access`, `library-added`); removing one deletes, in one batch, the person's setup values for it and the bindings of their saved secrets to it, and is audited (`library-removed`). The secrets themselves stay on the person's page of secrets (D-106): another tool may use them, and adding the tool again offers them back (D-105).
  3. **The rule is enforced where a tool is reached**: the dispatcher refuses a production call to a tool with a rule from a person who may not add it (`403 NOT_AVAILABLE`) or has not added it (`403 NOT_IN_LIBRARY`, with the library's address); the MCP sign-in sends such a person to the tool's page of their library before the consent, as it sends them to the setup (D-098). Previews keep their own rule (`canPreview`). The roles × actions matrix still decides each action (D-039): availability is who may have the tool, not what they may do with it.
  4. **A tool without a rule is open as before**: every member who may call it reaches it with no install, and it shows as already in their library, not removable. A first `forgeron deploy` creates such a tool. Saving a rule on it is the admin's switch to libraries; the Availability tab warns that people then add it to keep using it.
  5. **Routes** (contract `library.ts`): for any member, `GET /api/library` (added and available tools, with whether a setup is unfinished), `GET /api/library/{tool}` (the tool for the person: summary, guide, where to finish the setup, how to use it on the web, in Claude and in a terminal, only once added), `POST` (adds it; answers the setup's address when something is missing) and `DELETE` (`409` for an open tool); for admins, `GET` and `PUT /api/tools/{tool}/availability` (a person named must be a member). The setup page may now send a person back to `/library/<tool>` as well as to the OAuth step.
  6. **Console**: Home is the library (_My tools_, _Available to you_, _Add_, _Use_, _Finish setup_); the tool page gets an admin tab _Availability_. The tool's page in the library comes with the member's sheet (next decision).
- **Why**: a tool is something a person chooses to use, gives their own key to, and stops using; an admin decides who may, without a role per tool.
- **Rejected**: enforcing libraries on every existing tool at once (every person would lose their tools until they add them again); availability as one more role of the matrix (a role is about actions; who may have a tool is about people, and roles are per tool); revoking the person's tokens on removal (the dispatcher refuses them already, and a session is not per tool); deleting the person's secrets on removal (another tool may use them, and the guide promises they stay).
- **Not verified**: the MCP sign-in's redirect to the library is not driven by a test (the refusal at the dispatcher is, through the whole gateway); the console checked in the preview harness only.
- **Applied in**: `packages/registry/src/modules/library/`, `modules/templates/store.ts`, `migrations.golden.json`; `packages/platform-contract/src/library.ts`, `addresses.ts`; `apps/gateway/src/library/library.ts`, `platform/library.ts`, `dispatch/user-secrets.ts`, `identity/mcp-oauth/mcp-oauth.ts`; `apps/console/src/features/portal/{home,library,mock}.ts(x)`, `features/tools/tabs/availability-tab.tsx`, `mock/install.ts`; `docs/archive/console-ux.md`.
