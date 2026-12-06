+++
id = "DEC-0121"
title = "Two ways in: a marketplace's releases, or a repository's branches; approvals come with the update"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0123", "DEC-0125"]
+++

Former id: D-121

- **Date**: 10/11/2026 · **Status**: Active · Replaces D-055 in part (production is reached through an update), completes D-116 and D-120 · Points 2 (repository updates), 4 (`withoutRelease`) and 5 (by itself) replaced by D-125
- **Decision** ([`lifecycle.md`](../../docs/lifecycle.md)):
  1. **Two sources.** A tool comes from a **marketplace** (a monorepo of finished tools: Forgeron takes the latest release of each) or from a **GitHub repository that holds only it** (each pushed branch is a preview, a deleted branch's preview goes). One source per tool in a workspace. `tool_sources` (migration `0033`, templates module) records it: the marketplace and the tool's name there, or the repository, the **production branch** (`main` by default) and **update by itself**. A tool deployed before has no row: a repository on `main`, updated by hand.
  2. **Updates.** A marketplace tool has an update when the marketplace publishes a newer release; a repository tool when the preview of its production branch serves another version than production. `GET /api/tools/{tool}/source` says what it brings (changelog, release or not, what it asks to approve); `POST /api/tools/{tool}/update` puts it in production, refused when the update changed since it was read (`STALE`). Admin MCP: `tool_source`, `tool_update`.
  3. **Approvals come with the update.** No screen of approvals: the install, update and promotion dialogs list what the version asks for, and the admin approves there (`approve`, an admin's, never a deployment token's). Installing from a marketplace approves what the sheet showed and puts the tool in production where the gateway can deploy. The approvals API and `resources_approve` stay, for the admin MCP.
  4. **A release is advised, not required.** Production takes a build with no changelog entry when an admin says so (`withoutRelease`, written in the audit line); a release that declares too little is still refused. `forgeron release` runs on the production branch only, so that two branches never number the same version. A marketplace's publication is its release.
  5. **By itself.** With _update by itself_, a deployment of the production branch goes to production when it is a release and asks for nothing new; a marketplace sync updates the tools that update by themselves. Otherwise the update waits on the tool's page, with the reason.
  6. **No cron, no webhook, no build on the platform.** The repository's CI builds and pushes (`forgeron deploy`, the deploy action, D-004); the generated workflow deploys every pushed branch and closes a deleted one's preview (`FORGERON_BRANCH`). Opening the marketplaces syncs, after the answer, those read more than an hour ago. A Worker cannot run the build (no file system, no process); a container could, later.
  7. **Add from GitHub.** `POST /api/tools/from-repository` creates the tool (no environment, nobody may add it yet) and gives, once, the deployment token for the repository's `FORGERON_TOKEN`.
  8. **A marketplace entry may point to another repository** (`repo` in `forgeron-marketplace.json`): a tool developed in its own repository is published without being copied, read with the marketplace's token.
  9. **Data between branches.** A new branch starts with no data. `POST /api/tools/{tool}/branches/{branch}/data` replaces a branch's data by another branch's: both previews, the same migrations, at most 50,000 rows, the tool's name typed to confirm, audited. Production's data is never copied nor replaced.
  10. **Generators.** `forgeron init marketplace` (index, `tools/`, release workflow); `forgeron init <name>` at a marketplace's root puts the tool in `tools/<name>/` and lists it; alone, it writes the deploy workflow. Each repository gets `AGENTS.md`, `CLAUDE.md` (`@AGENTS.md`) and `docs/lifecycle.md`, a copy of this repository's, kept identical by a test.
- **Why**: a marketplace is for finished tools an admin installs and updates; a repository is where a tool is developed, branch by branch, as on Vercel or Cloudflare. Approving on a separate screen made an update two trips for one decision.
- **Rejected**: branches in a marketplace (the interface only needs the latest release); a monorepo of tools developed together (a branch would hold several tools); a GitHub App or webhooks (a secret to keep and an inbound route, when the CI already pushes); building in a Worker; numbering versions on secondary branches (two branches would release `1.3.0`); copying production's data into a branch (personal data at developers').
- **Not done**: a newer marketplace release is seen only once the marketplace is synced (by hand, or when the marketplaces are opened); a marketplace whose sync fails is tried again each time they are opened; the published name of the deploy action is still to be confirmed (D-004); the copy of data is row by row in one request of the gateway (hence the limit); the `edicia-forgeron` repository is not regenerated.
- **Not verified**: the deploy action on a real GitHub `delete` event (`github.event.ref`); auto-update after a real deployment (tested against a simulated host); the console checked in the preview harness only.
- **Applied in**: `packages/registry/src/modules/templates/`, `deploy.ts`, `modules/catalog/store.ts`, `migrations.golden.json`; `packages/hosting/src/{core,deploy}.ts`; `packages/manifest/src/marketplace.ts`; `packages/platform-contract/src/{sources,bearer,marketplaces,templates}.ts`; `apps/gateway/src/sources/`, `platform/{sources,marketplaces,templates}.ts`, `deploy/{deploy,promote}.ts`, `marketplace/`, `admin-mcp/tools.ts`; `apps/console/src/features/{tools,marketplace,database}/`, `app.tsx`, `shell/routes.ts`, `mock/install.ts`; `apps/cli/src/{scaffold,workflow}.ts`, `commands/{init,preview}.ts`; `.github/actions/deploy/action.yml`; `docs/lifecycle.md`, `sdk.md`, `archive/console-ux.md`, `ARCHITECTURE.md`, `README.md`.
