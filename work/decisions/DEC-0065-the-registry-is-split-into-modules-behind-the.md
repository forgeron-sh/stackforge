+++
id = "DEC-0065"
title = "The registry is split into modules behind the same `createRegistry`; the migration order stays global and frozen"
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

Former id: D-065

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **`packages/registry/src/modules/<domain>/`** for `catalog` (tools, builds, versions, environments, deployments, README and images), `secrets` (tool and per-person secrets), `connections`, `members` (members, invitations, domains, seats), `identity-store` (one-time codes, token revocation), `approvals`, `access` (the roles × actions matrix) and `audit` (the read side and `recordAudit`). Each has `store.ts` (the SQL), `types.ts` where it has types, `migrations.ts` where it owns tables, and `public.ts`, the only file another part of the registry may import. `registry.ts` composes them behind the unchanged `createRegistry(d1, options)`; `index.ts` and its 29 importers do not change. The method names are the same 69 (checked against the old object).
  2. **`kernel/`** holds what every module shares and knows no module (`kernel-is-generic`): `createKernel` (the D1 handle, `now`, `newId`, `all`, `first`, `write`, `secretBox`, `auditStatement`), `Row`, `text`, `json`, `RegistryError`, the audit types, `st`. **`auditStatement` stays a statement builder in the kernel**: a module puts it in the same `d1.batch` as the write it records, so the line cannot be written without the change, or the change without the line. `audit-atomicity.test.ts` shows it for activation, role access, members and approvals with a trigger that makes the audit insert fail.
  3. **A module asks another through a narrow port**: `secrets`, `connections`, `approvals` and `access` take a `CatalogPort` (`requireTool` and the few catalog methods they call), a `Pick` of the catalog's public API.
  4. **Migrations**: each module exports its own list and keeps the global number in the name; `migrations.ts` composes the lists sorted by name and throws on a duplicate name. A migration that spans several modules (`0001`, `0016`, `0019`) belongs to the module that owns the tables it creates or removes. The migrations of stores that are not modules yet (`0010` gateway code, `0015` identity config, `0017` SAML, `0018` gateway assets) are in `root-migrations.ts`. `migrations.golden.json` is the list as installed (0001 to 0021), generated from the unsplit file and byte-identical to it; `migrations.test.ts` compares the composed list with it (names, fingerprints, statements, order), applies it on a D1, and checks that a D1 installed with the frozen list finds nothing pending, missing, edited or late. A new migration is appended to the frozen copy; an existing entry is never changed.
  5. **Rules, each with a case in `scripts/deps-selftest.ts`**: `module-uses-public-api` (a module imports another's `public.ts` only), `registry-root-uses-module-public-api` (nor does the rest of the package), `kernel-is-generic`.
- **Why**: `registry.ts` was one 1,750-line closure that most work touched. Splitting by domain makes a change local, the rules keep the doors shut, and the frozen list keeps the installed D1 (at 0021) from reporting MISSING or EDITED.
- **Rejected**: Awilix or any container (D-063 and the spike: the modules are few and SQL-bound); a domain / persistence split inside each module (the logic is SQL statements); one package per module; per-module numbering (the installed D1 orders by global name); making `auditStatement` a call to the audit module (the line would leave the batch); a differently shaped API (the 54 importers would change).
- **Know**: an intra-module call still uses `this` as before, so a method called detached from the registry object fails as it always did. The registry is a spread of the modules' objects: two modules defining the same method name would silently override one another; the unchanged list of 69 names rules it out today, nothing forbids it tomorrow. `approvals` has no migration list: its table is created by `0001`, owned by `catalog`. `unapproved` moved from the access region to `approvals`, where its table is.
- **Not verified**: the migrations were applied on the in-memory D1 only, not on a copy of the installed D1 and not on Cloudflare; the audit atomicity is shown for four modules (catalog `activate`, access, members, approvals), not for each of the 10 audit statements; nothing was deployed.
- **Applied in**: FOR-156; `packages/registry/src/{kernel,modules,registry.ts,migrations.ts,root-migrations.ts,migrations.golden.json}`, `.dependency-cruiser.cjs`, `scripts/deps-selftest.ts`, `docs/ARCHITECTURE.md`, `packages/registry/README.md`.
