+++
id = "DEC-0116"
title = "Marketplaces: a GitHub repository of tool bundles a workspace adds, synced into a hidden catalogue and installed like a template"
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

Former id: D-116

- **Date**: 10/11/2026 · **Status**: Active
- **Decision**:
  1. **What a marketplace is**: a GitHub repository with `forgeron-marketplace.json` at its root (`MarketplaceIndexSchema` in `@forgeron/manifest`): a name, a title, and per tool its version, the tag of the release that holds its bundle (`forgeron bundle`, D-115), the file's name and its SHA-256. The repository's own CI builds and publishes (D-004); the platform builds nothing.
  2. **Where it lives**: a table `marketplaces` (migration `0029`, new registry module): workspace, `owner/name`, the read token **sealed** under `marketplace/<workspace>/<id>` (added to the re-sealing, D-108), the index's title and the last sync's state. What it offers is recorded as the tools, builds, docs and versions of the hidden workspace `@mp:<id>`, with the calls a deployment uses, exactly as `@templates` holds the templates (D-081). Removing a marketplace deletes that workspace's tools and the token; the tools already installed stay the workspace's.
  3. **Sync** (`apps/gateway/src/marketplace/`): reads the index through GitHub's contents API, and for each tool whose version is not recorded yet, downloads the release asset through the releases API (25 MB at most), then treats it as untrusted code: the SHA-256 the index gives, the bundle's format, name and version, `ManifestSchema`, the manifest's name and version against the index, `docsProblem`. A refused tool is reported with its reason and does not stop the others. The token goes to `api.github.com` only: an asset address outside the API is refused, and the download's redirect to GitHub's storage drops the header. A sync is by hand (_Sync_ in the console); there is no schedule.
  4. **The official marketplace** is the template catalogue `@templates` itself, with the id `official`: when `OFFICIAL_MARKETPLACE` names a public repository, an admin's sync of it fills `@templates` with the same code (no token). This is the step D-081 lacked to fill the catalogue on a real install.
  5. **Install** is the template install, given a source: `installTemplate`, `createInstallPlan` and `installFromPlan` take `@templates` (default) or `@mp:<id>`; a plan keeps its source (migration `0030`). Same batch, same pending approvals, same audit line (with the source in its detail).
  6. **Routes** (contract `marketplaces.ts`, handler `platform/marketplaces.ts`), all **admin only**: list, add (`400` not `owner/name`, `409` already added), remove, sync (`502` with GitHub's refusal in words, kept on the marketplace), list the tools, a tool's technical card (README, guide, actions, roles, hosts, secrets, connectors, database, changelog), install, install plan. **Admin MCP**: `marketplace_list`, `marketplace_tools`, and `tool_install_plan` takes an optional `marketplace`. Adding, syncing and removing are not on the MCP.
  7. **Console**: a _Marketplace_ screen (admin, `g k`) and a technical sheet per tool (`docs/archive/console-ux.md`, "Marketplace").
- **Why**: a company's own tools (D-114) need a way into its workspace without a deployment token per tool, and an admin must read what a tool asks for before it exists.
- **Rejected**: the platform building from source (no build machines, D-004); a tarball per tool (an archive parser in a Worker, D-115); pushing bundles from the marketplace's CI into each workspace (one deployment token per workspace in that CI, and no review before install); adding or syncing a marketplace from the admin MCP (an instruction slipped into a document could point the workspace at a repository and pull its code in); a schedule (a sync records third-party code: an admin starts it).
- **Not done**: images of a marketplace tool's README or guide are not served on the technical sheet (only the text); an installed tool is not told about a newer version in its marketplace (updating an installed tool is not done, as in D-081); the token cannot be changed in place (remove and add again).
- **Not verified**: no real GitHub (a simulated API in the tests: index, release, asset, wrong hash, a bundle naming another tool, a private repository without token); the console checked in the preview harness only.
- **Applied in**: `packages/manifest/src/marketplace.ts`, `packages/registry/src/modules/{marketplaces,templates}/`, `reseal.ts`, `migrations.golden.json`, `packages/platform-contract/src/marketplaces.ts`, `addresses.ts`, `apps/gateway/src/marketplace/`, `platform/marketplaces.ts`, `admin-mcp/tools.ts`, `env.ts`, `apps/console/src/features/marketplace/`, `mock/marketplaces.ts`; `docs/sdk.md` §17, `docs/archive/console-ux.md`, `docs/self-host.md`, `docs/ARCHITECTURE.md`.
