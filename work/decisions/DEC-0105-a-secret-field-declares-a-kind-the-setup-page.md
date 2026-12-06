+++
id = "DEC-0105"
title = "A secret field declares a `kind`; the setup page offers the person's saved secrets of that kind and binds one by a click (FOR-172, ticket 2 of the registry)"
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

Former id: D-105

- **Date**: 09/11/2026 · **Status**: Active · second step of D-104 (`docs/spikes/secret-registry.md`)
- **Decision**:
  1. **The declaration**: `field.secret({ label, why, help?, kind? })`; `kind` goes to `resources.userSecrets.<NAME>.kind` in the manifest (`^[a-z][a-z0-9]*(\.[a-z0-9][a-z0-9-]*)*$`, 60 characters at most). Changing it is a `patch` of the manifest's diff (like a label), because it only changes which saved secrets are _offered_, and an admin's approval of the request is not touched.
  2. **A secret made on the page** is saved with the tool's label and kind (`setUserSecret` takes `label` and `kind` for a secret it creates; a rotation keeps them). Secrets that existed before the registry keep their field name as label and have no kind.
  3. **The offer**: for each secret field, if the person has saved secrets in this workspace that this field is not already using, the page shows a select: "Enter a new one", then **"Same kind"** (only if the field has a kind and the saved secret has the same one), then **"Your other saved secrets"**, each with its label and the tools that use it. Nothing is offered by field name: a name does not say that two values are the same thing. The page never shows a value.
  4. **The choice** (`use:NAME`, in the form or in JSON): it must be the person's own secret in the tool's workspace (`not available` otherwise, the same answer as for one that does not exist); choosing a saved secret **and** typing a value is refused; the tool's check (D-101) runs on the chosen value; only then is the tool-wide binding made (`bindUserSecret`), in one batch with the audit line `secret:bound` (actor the person, detail the field and the secret's id, **never a value**). The binding follows the latest version.
  5. **Effect**: one secret, several bindings. A new version of the secret (a rotation typed on any of the tools) changes what all of them get. Clearing one tool's field (the admin's revocation, D-036) unbinds it and keeps the secret for the others; a secret that no binding uses is deleted only by the revocation that unbound it.
  6. **The Odoo template** declares `kind: "odoo.api-key"` for the key and `"odoo.login"` for the login.
- **Why**: the owner wants a person to give an Odoo key once and reuse it in other tools without retyping, while one tool cannot harvest what the person gave another.
- **Rejected**: offering by field name; binding in silence when only one secret matches; a binding made before the check; showing which value is which (the label and the tools that use it say enough).
- **Not done**: the "My secrets" page (a person still cannot see or change a secret outside a tool's setup page), the admin's route and audit line, branch scopes, re-sealing, dropping `user_secrets` (tickets 3 to 7 of the spike). A saved secret that the person typed into a _plain_ field of another tool is not offered (plain values are not in the registry).
- **Not verified**: no browser; the select's markup and wording were seen only as HTML in tests.
- **Applied in**: `packages/manifest/src/schema.ts`, `packages/sdk/src/config.ts`, `packages/registry/src/modules/secrets/store.ts` (`listPersonSecrets`, `readPersonSecret`, `bindUserSecret`), `packages/runtime/src/secrets.ts` (`SavedSecrets`), `apps/gateway/src/dispatch/user-secrets.ts`, `templates/odoo-gateway/forgeron.config.ts`, `docs/sdk.md` §10.
