+++
id = "DEC-0115"
title = "A tool has a summary and a guide for the people who use it; `forgeron bundle` writes a build as one file for a marketplace"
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

Former id: D-115

- **Date**: 10/11/2026 · **Status**: Active
- **Decision**:
  1. **`summary`** (config and manifest, optional): one sentence for the people who use the tool, with no technical term. The catalog's `summary` is the `summary`, else the `description` as before. A change is a `tool.text-changed` of impact patch, as for `description`.
  2. **`GUIDE.md`** (optional, next to `README.md`): the tool explained to the people who use it. It is collected at build like the README (D-061): its relative images too, the same limits (1 MB a file, 5 MB in all), `manifest.docs.guide` keeps its size and hash, `docs.json` its content, the platform checks it again (`docsProblem`) and stores it among the build's files under `GUIDE.md`. The tool card gains `guide` (text or `null`). The README stays the technical text, for administrators.
  3. **`forgeron bundle [--out <dir>]`** builds the tool of the current folder and writes `<name>-<version>.forgeron.json` (default `.forgeron/bundle/`): `{ format: "forgeron.bundle/1", name, version, build }`, where `build` is the body `forgeron deploy` sends (`ToolBundle` in `@forgeron/hosting`). It prints the file and its SHA-256. One JSON file, so a Worker reads it without an archive library. The CLI's deploy and bundle read `.forgeron/build/` through the same `readBuild`.
- **Why**: a member's library must speak to the person, not to the developer; and a marketplace needs a built tool the platform can take without a build step (D-004).
- **Rejected**: a guide inside the README behind a marker (one file for two readers, and the console would have to cut markdown); a tarball of `.forgeron/build/` (an archive parser in the gateway); the `build.json` file hashes in the bundle (the index will carry the hash of the whole file).
- **Not done**: nothing reads a bundle yet (marketplaces come next); the console does not show the guide yet.
- **Applied in**: `packages/manifest/src/{schema,catalog,diff}.ts`, `packages/sdk/src/config.ts`, `packages/compiler/src/{docs,manifest}.ts`, `packages/hosting/src/core.ts`, `packages/registry/src/{docs-check,catalog}.ts`, `packages/registry/src/modules/catalog/store.ts`, `apps/cli/src/{built,cli}.ts`, `apps/cli/src/commands/{bundle,deploy}.ts`, `docs/sdk.md` §3, §5 and §14.
