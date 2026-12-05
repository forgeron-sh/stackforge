+++
id = "DEC-0058"
title = "The console shell: one workspace switcher, the person's menu at the bottom, and a settings area with its own sidebar"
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

Former id: D-058

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**: the sidebar has no product name and no second workspace label. Top: one workspace switcher (the logo mark, the workspace name, a chevron) whose menu lists the workspaces the person belongs to, then, for an admin, "Workspace settings" and "Invite people" (which opens the members page with the invite dialog). Then a search button (`/`), the navigation in two groups (Home, Tools; then Members, Approvals, Audit log for admins) and Settings at the bottom. Footer: the person's menu (avatar and name; Profile, theme System, Forge or Atelier, Documentation, Sign out). Shortcuts: `g` then the route's letter, `/` for search; neither works while typing in a field or while a menu or dialog is open. At phone width the sidebar is a drawer. Settings is an area with its own sidebar ("Back to app", then Account, Workspace, Administration, from the routes that carry `settings`): Account for everyone, the other two for admins. A settings page is titled groups of cards of rows (label and description left, control right, a chevron on a row that opens a sub-page) with a Danger zone last. The theme choice (system, Forge, Atelier) is the person's and is kept in this browser (`localStorage`, key `forgeron-theme`); `system` follows `prefers-color-scheme`. New `@forgeron/ui` components: `Menu`, `Avatar`, `SettingsGroup`, `SettingsRow`, a heading and icons on `Nav`.
- **Why**: the owner found the old sidebar dense and meaningless; people know the switcher, account menu and settings area of Linear and Vercel, and settings were one page among others.
- **Rejected**: a command palette with actions (the search only goes to pages for now); a theme stored on the platform (nothing on the server needs it); one settings page with tabs (it does not hold Account and Workspace settings apart).
- **Know**: the platform has no API for the person's sessions, connected accounts across tools, personal secrets or seat limits, nor for listing several workspaces; those pages say so instead of showing invented data, and the switcher lists the current workspace only. The Documentation link points at the site's address (`https://forgeron.app`), not at a documentation page. Deleting a workspace is not offered by the console: the Danger zone says where it is done.
- **Applied in**: FOR-134; `apps/console/src/shell`, `apps/console/src/features/settings`, `packages/ui/src` (`menu`, `avatar`, `settings`, `shell`).
