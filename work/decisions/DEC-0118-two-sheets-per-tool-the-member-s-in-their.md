+++
id = "DEC-0118"
title = "Two sheets per tool: the member's in their library, with nothing technical; the admin's in Tools, which becomes the technical screens"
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

Former id: D-118

- **Date**: 10/11/2026 · **Status**: Active
- **Decision**:
  1. **The member's sheet** (`/library/<tool>`, console `features/portal/library-page.tsx`, data from `GET /api/library/{tool}`, D-117): the summary, the guide, adding and removing the tool, finishing its setup, and how to use it in the browser, in Claude and in a terminal, shown only once it is added and set up. Adding a tool that asks for something takes the person to its setup page, which brings them back. No version, role, action, interface name, resource or README reaches it.
  2. **The admin's sheet** is the tool page in Tools: the Overview (README, details, how to install, and now _What its users read_), branches, versions, availability, access, database, secrets, activity. The Tools screens are for admins and developers (a new console access level `developer`); a member's way to a tool is their library.
  3. **The Secrets tab is for admins**: it lists who holds which secret. A person's own are given through the setup page and listed on their page of secrets (D-106).
- **Why**: the person who uses a tool needs to know what it does for them and how to start, not how it is built; the admin needs the opposite.
- **Rejected**: one card with technical parts hidden by role (the same screen would keep growing both ways); keeping Tools in a member's menu (it shows branches, versions and roles).
- **Not done**: the images of a guide on the member's sheet come from the catalog's assets, so they need the person to be a member of the workspace, as before; a developer without the admin role still sees only the Overview tab of a tool, as before.
- **Applied in**: `apps/console/src/features/portal/{library-page,library,routes,tool-card,mock}.ts(x)`, `portal.css`, `apps/console/src/shell/access.ts`, `features/tools/{routes,register}.ts`; `docs/archive/console-ux.md`.
