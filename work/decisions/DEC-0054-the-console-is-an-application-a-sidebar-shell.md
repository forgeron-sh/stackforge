+++
id = "DEC-0054"
title = "The console is an application: a sidebar shell, path routing with the History API, and screens for the first run, members, settings and the audit log"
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

Former id: D-054

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**:
  1. `apps/console` draws a shell (`@forgeron/ui` `AppShell`, `Sidebar`, `Nav`): the workspace and the signed-in person with sign-out in the `surface` sidebar, content on `bg`, a skip link, and at 800px or less the sidebar collapses behind a menu button. Forge (dark) is the default; Atelier (light) is `data-theme="light"` set from `prefers-color-scheme` and kept in step with it. There is no manual toggle.
  2. **Routing is the History API and one table** (`router.ts`): `/`, `/tools`, `/tools/<name>`, `/members`, `/approvals`, `/audit`, `/settings`. No router dependency: seven paths do not justify one. The gateway answers any path that is not a file with the console (`not_found_handling: single-page-application`), so a deep link or a reload lands in the app. A plain click on a link routes in the page and moves focus to the content; a modified click is the browser's. The tool pages (FOR-130) replace `ToolPage` and take the `/tools/<name>` route.
  3. **Admin-only screens are hidden from a member**, not greyed: Members, Approvals, Audit log and Settings are in the sidebar of an admin only; a member who types the address gets "This page is for admins". The platform still refuses every call (403); the screen says so first and does not ask.
  4. **Three small JSON routes** were added to the console API because no screen could be drawn without them: `GET /api/workspace` (the person, the endpoint, and counts: members, pending invitations, tools, tools with a version on an environment, whether any action was ever called; for admins also which sign-in methods are on and the mail mode), `GET /api/approvals` with `POST /api/approvals/<id>` (the console called `/api/tools/<tool>/approvals`, which never existed; deciding is admin-only and audited by the registry, once), and `GET /api/audit` (the latest lines of the tools, newest first, `detail` not sent, the actor as an email when it is a member).
  5. **The first-run checklist is computed, not stored**: signed in (always true once the page loads), team invited (a second member or a pending invitation), first tool deployed (a version on any environment), first call made (an `action` line in the audit log of any tool). It is true after a reload and for every member. Each step that is not done shows its exact CLI commands in a copy block.
  6. **Settings** edits the one single sign-on provider (OIDC, Entra ID or Google; or SAML 2.0): saving one replaces the other, and the form says so. A client secret goes in and never comes back (empty keeps the saved one); a save carries the saved `groupRoles` along, which the form does not edit, so it does not drop them. Email sign-in and the mail mode (D-049, D-051) are the install's: shown with a warning for `console`, changed by installing again.
  7. **A local harness** (`bun run --cwd apps/console harness`, the `console-harness` preview) runs the console on an in-memory gateway (`src/mock/install.ts`, `VITE_MOCK=1`; `?mock=fresh|member|signedout|error|slow`). It is dead code in a build: `import.meta.env.VITE_MOCK` is replaced by `undefined` and the module is not emitted.
  8. **Same product as the landing page**: the console reuses `@forgeron/ui` as `apps/site` does (the same `Logo` anvil, tokens, 48px grid on `bg`), and `CopyBlock` and `Input` follow the reference `CodeBlock` and `Input` of `assets/design-system/components` (title bar with a bordered Copy button, `$` prompt in `ink-muted`, field on `bg`).
- **Why**: the first real install showed a console with no navigation and no way to know what to do first. The checklist answers that from data the platform already holds.
- **Rejected**: `react-router` (a dependency for seven paths); hash routing (the gateway already falls back to the console, and paths are what people share); a stored "onboarding done" flag (it can disagree with the workspace); a theme toggle (the system's scheme is the person's choice, and a stored one is state to explain).
- **Know**: the audit log lists the lines tied to a tool (actions, deployments, approvals, access); changes of members, invitations and the sign-in provider have no tool and are not in it yet. `ToolsList` still shows versions as badges; `EnvTag` shapes come with the tool pages.
- **Not verified**: no real workspace was used: every screen was seen against the harness only. The copy blocks hold commands as `docs/sdk.md` and the CLI state them; `forgeron deploy --env preview --branch <name>` keeps `<name>` for the person to replace.
- **Applied in**: FOR-129; `apps/console/src`, `packages/ui/src` (`shell`, `feedback`, `form`, `dialog`, `copy-block`, `tabs`), `apps/gateway/src/console-api/workspace.ts`, `approvals.ts`, `audit.ts`.
