+++
id = "DEC-0096"
title = "A tool declares a `setup`: plain fields in the manifest, secret fields as `resources.userSecrets` (FOR-171, ticket 2)"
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

Former id: D-096

- **Date**: 09/11/2026 · **Status**: Active · first step of `docs/spikes/tool-setup-oauth.md`
- **Decision**: `forgeron.config.ts` takes `setup: { fields, check? }`, with the helpers `field.text`, `field.choice` and `field.secret` from `@forgeron/sdk`. At build, a **secret field moves into `resources.userSecrets`** (same name, label, help, why); the **plain fields stay in the manifest's `setup.fields`**, each with an explicit `required`. A secret declared both in `setup` and in `resources.userSecrets` is a build error; `resources.userSecrets` alone is unchanged. The manifest schema refuses a `check` that is not an action of the tool, a field name that is not `camelCase`, a choice with no option and a `secret` in `setup.fields`. The manifest diff has `setup.field-added` (minor), `setup.field-removed` (patch), `setup.field-changed` (minor when made required or of another type, else patch) and `setup.check-changed` (patch), none of which asks the admin to approve anything.
- **Why**: a secret already has everything the spike wants for it (approval of a new request, sealed storage, a header to the call, revocation: D-036), and the diff already treats it as a resource to approve. Keeping it in `resources.userSecrets` means a tool cannot dodge that approval by moving a secret to `setup`, and nothing downstream changes. Only what is new, the plain values and the check, needs a place in the manifest.
- **Decisions of the spike taken here**, on its recommendations, as the owner asked for autonomy on 2026-11-09 and to be confirmed: setup is per tool and per person, never per environment; plain values are kept in clear (a later ticket); `check` is optional and internal. The web as the only place (decision 1) and the removal of the CLI prompt are not applied by this change.
- **Rejected**: the secret fields in the manifest's `setup` (a second place to approve, store and diff them); an `order` key (plain fields come first, then the secrets, in declaration order); a `required: false` secret (a secret a tool asks for is required, as today).
- **Not done**: everything that makes use of the declaration: `user_setup` storage, `x-forgeron-user-setup`, `ctx.user.setup`, the page, the OAuth step, the `check` call, the CLI change (tickets 3 to 7 of the spike). The Odoo template now declares its two per-person secrets through `setup`; its manifest is the same as before.
- **Applied in**: `packages/manifest/src/schema.ts`, `diff.ts`; `packages/sdk/src/config.ts`; `packages/compiler/src/manifest.ts`; `templates/odoo-gateway/forgeron.config.ts`; `docs/sdk.md` §3 and §10.
