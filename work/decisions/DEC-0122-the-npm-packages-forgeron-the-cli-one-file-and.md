+++
id = "DEC-0122"
title = "The npm packages: `forgeron` (the CLI, one file) and `@forgeron/sdk`, `runtime`, `manifest`, built by tsdown, released together"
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

Former id: D-122

- **Date**: 10/11/2026 · **Status**: Active · Applies D-086; replaces `sdk.md` §18's single `forgeron` package with subpaths
- **Decision**:
  1. **Four published packages**: `forgeron` (the CLI), `@forgeron/sdk`, `@forgeron/runtime`, `@forgeron/manifest` (`scripts/packages.ts`). The others stay private: the compiler, hosting, registry, platform contract and playground are bundled into the CLI; the UI, connectors and templates later.
  2. **Built by tsdown** (Rolldown, the Vite team's library packager; `0.23.5`, pinned: 0.23.7 brings rolldown 1.3, whose WebAssembly binding pulls a beta of `@emnapi` that breaks `astro check`): the CLI as one ES module for Node (`dist/index.mjs`, 234 kB), the SDK, the runtime and the manifest as ES modules with their types. The workspace keeps importing `src/`; `scripts/pack.ts` writes `dist/package.json` with `exports` on the built files and `workspace:*` replaced by the version, and `dist/` is what npm receives.
  3. **The CLI keeps the SDK, the runtime and the manifest as dependencies**: the compiler bundles the runtime and the SDK into a tool's Worker, resolved from where the CLI is installed. Its own npm dependencies (rolldown, miniflare, zod, kysely) are declared, not bundled. A new tool (`forgeron init`) depends on `@forgeron/sdk` and, for its scripts, on `forgeron`, at the CLI's own version, written in at build (`__FORGERON_VERSION__`).
  4. **One version for all**, release-please in monorepo mode: a component per package plus the platform (`.`), linked versions, a changelog per package; the platform's tag stays `v<version>`. The first release is `0.1.0`.
  5. **Proved before published**: `bun run packages:smoke` packs the four, installs them with npm in an empty folder, runs `forgeron --version`, `forgeron init`, then the new tool's `npm run build`, `npm test` and `forgeron bundle`. CI runs it on every pull request; the release workflow runs it again, then `scripts/publish.ts` publishes in dependency order, skipping a version already on npm.
  6. **No token** (npm's rules of 2026: legacy tokens are gone, publishing with a granular token ends in January 2027): the release workflow publishes by **trusted publishing** (OIDC, `id-token: write`) on a runner hosted by GitHub, which trusted publishing requires. A trusted publisher can only be set on a package that exists, so each package's **first publication is made by hand** by a maintainer (`npm login`, then `bun run packages:build` and `bun scripts/publish.ts`); then `npm trust github <package> --file release.yml --repo forgeron-sh/monorepo --allow-publish` for each, and the next release publishes alone. Provenance comes with trusted publishing once the repository is public; it is private today, so none yet.
- **Why**: Node does not load TypeScript from `node_modules`, nor extensionless imports: the sources cannot be published as they are. One file for the CLI keeps the private packages private and the install small.
- **Rejected**: one `forgeron` package holding the SDK and the CLI (`sdk.md` §18 before): the code imports `@forgeron/sdk` everywhere, and D-086 had chosen the scoped name; publishing every workspace package; `bun build` (no types); `publishConfig` rewriting `exports` (npm does not honour it).
- **Not done**: nothing is published (the first publication is the owner's, by hand); trusted publishers are set per package once it exists, and the first trusted publication must follow within two days or the setting expires; `create-forgeron` and the empty `@forgeron/cli`, `@forgeron/core` are not reserved.
- **Applied in**: `scripts/{packages,pack,publish,smoke-packages}.ts`; `apps/cli/{tsdown.config.ts,package.json,README.md}`, `apps/cli/src/{version,template,cli}.ts`, `commands/init.ts`; `packages/{sdk,runtime,manifest}/{tsdown.config.ts,package.json,README.md}`; `release-please-config.json`, `.release-please-manifest.json`; `.github/workflows/{release,ci}.yml`; `docs/sdk.md` §5, §18.
