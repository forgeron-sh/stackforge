+++
id = "DEC-0123"
title = "A GitHub App per workspace, and CI that deploys with GitHub Actions' identity, no token"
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

Former id: D-123

- **Date**: 12/11/2026 · **Status**: Active · Completes D-121 (its "Rejected: a GitHub App or webhooks" no longer holds) and D-004 (the deploy action has a name)
- **Decision**:
  1. **CI with no token.** `POST /deploy`, `DELETE /deploy`, `/promote` and `/rollback` take a GitHub Actions identity token (OIDC, issuer `https://token.actions.githubusercontent.com`, RS256, keys from its JWKS) whose audience is the workspace's address `https://<workspace>.<domain>`. The gateway reads the `repository` and `repository_id` claims and deploys the tool linked to that repository in this workspace; none is a 403. One `deployCaller` (`deploy/deploy.ts`) takes this or a `fgt.` deployment token, for every route that took the token. The RS256 check is shared with the OIDC sign-in (`identity/authn/jwt.ts`).
  2. **A repository by its number.** `tool_sources.repo_id` (migration `0034`) keeps GitHub's number when it is known: a renamed repository keeps its tool, and one deleted then made again under the same name is not the linked one. A link with no number matches the name, without case (`toolByRepository`).
  3. **A GitHub App per workspace** (every route is served on `<workspace>.<domain>`, so the app is the workspace's): made from the console with GitHub's manifest flow (`/github/app/new`, `/github/app/callback`, a state signed with `AUTH_SECRET`, an admin's session at both ends), installed on organisations or accounts (`/github/app/installed`, checked with the app's own JWT). Its private key, webhook secret and client secret are sealed under `github-app/<workspace>` (migration `0035`, registry module `github`, re-sealed with the rest, D-108). Its permissions: contents, workflows, administration and statuses in writing, metadata in reading; its event: `delete`.
  4. **The webhook** (`/github/webhook`): each delivery is checked against the sealed secret (`X-Hub-Signature-256`). A deleted branch of a linked repository closes its preview; an installation created or deleted on GitHub is recorded. Other events are acknowledged.
  5. **The console** (`/api/github…`, admin): Settings → GitHub makes, shows and forgets the app. "Add from GitHub" lists the repositories its installations see (with `forgeron.config.ts` and their workflow) and links one in a click, adding the workflow when asked; without the app the dialog with a token stays. "New tool" makes a private repository in an organisation the app is installed on, links it, then commits the files of `forgeron init`, so its first push deploys. GitHub lets an app make a repository in an organisation only: an account is refused, with the reason.
  6. **After a deployment** of a repository tool whose owner has the app, a commit status `forgeron/<environment>` carries the address. It never fails the deployment.
  7. **The deploy action** stays in this repository, which is public: `forgeron-sh/monorepo/.github/actions/deploy@v<version>`. It installs the tool's dependencies (bun with a `bun.lock`, npm otherwise) before `forgeron test`, deploys when a token or GitHub's identity is there, and runs by default the CLI of its own release (read from `apps/cli/package.json` at the tag). The generated workflow has `id-token: write` and no secret; `FORGERON_ENDPOINT` (the action's `endpoint`) names the workspace when `.forgeron/project.json` does not.
  8. **`packages/scaffold`**: the files of a new tool and of a marketplace, as pure functions, used by `forgeron init` and by the gateway. Bundled into the CLI, not published.
  9. **The install**: `forgeron platform install --official-marketplace <owner/name>` sets `OFFICIAL_MARKETPLACE`, kept from one install to the next. The gateway is built with its release and commit, shown in Install information; a tool it makes depends on the SDK of that release.
- **Why**: copying a token into each repository's secrets was the step people missed, and it expired after a year; GitHub already says which repository runs. An app lets the console see repositories, make one, and close a preview when its branch goes, without asking for anything else.
- **Rejected**: one Forgeron app for every install (the app's webhook and callbacks are a workspace's address); a personal access token kept by the platform (tied to a person, wider than needed); an action in its own repository (`forgeron-sh/deploy-action`), useless while this one is public; building on the platform (D-121).
- **Not done**: the app is not created anywhere, and no real GitHub was called: everything is tested against a simulated GitHub. The first hundred repositories of each installation only. A repository linked by name before its number was known keeps no number until it is linked again. Pull requests are not commented on.
- **Applied in**: `apps/gateway/src/github/`, `identity/authn/jwt.ts`, `identity/sign-in/oidc.ts`, `deploy/{deploy,promote}.ts`, `platform/{github,bearer,workspace,app,test-app}.ts`, `gateway.ts`, `compose.ts`, `version.ts`, `scripts/build.ts`; `packages/registry/src/modules/{github,templates}/`, `reseal.ts`, `migrations.golden.json`; `packages/platform-contract/src/{github,workspace,addresses}.ts`; `packages/scaffold/`; `apps/cli/src/ci-credential.ts`, `commands/{init,deploy,preview,platform,gateway-identity}.ts`, `template.ts`, `tsdown.config.ts`; `.github/actions/deploy/`; `apps/console/src/features/{settings,tools}/`, `settings.tsx`, `workspace.ts`, `mock/install.ts`; `scripts/lifecycle.ts`; `docs/self-host.md`, `sdk.md` §15, `lifecycle.md`, `archive/console-ux.md`, `ARCHITECTURE.md`.
