+++
id = "DEC-0104"
title = "A registry of a person's secrets: secret, versions and bindings; an admin may set one with an audit the person sees (FOR-172)"
status = "proposed"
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

Former id: D-104

- **Date**: 09/11/2026 · **Status**: Proposed: the direction is the owner's (2026-11-09), the design is `docs/spikes/secret-registry.md`, five choices in it are the owner's to confirm; extends D-103
- **Decision**:
  1. **Admin sets a person's secret: yes, with audit** (the owner). The version records the administrator and `via: "admin"`; the audit line (`secret:set-by-admin`: admin, person, secret id, field names, never a value) is written in the same batch; the person sees it in their page as "set by an administrator on <date>". An administrator still reads no value (D-103 point 2 stays open).
  2. **Direction**: a person's secrets move to a registry of three parts: a **secret** (stable id, label, optional `kind`), immutable **versions** (a rotation adds one; each stores the additional data it was sealed with, so existing rows convert in SQL without re-sealing) and **bindings** (tool field, scope `*` / `production` / `preview` / `preview:<branch>`, secret, a pinned version or the latest). The tool's code and the header are unchanged.
  3. **A secret is reused only by the person's click**: a field with a `kind` is offered the person's saved secrets of that kind at setup; no binding is made by name or in silence; the admin's approval of the request (D-096) stays.
  4. **"My secrets"**: one page where the person sees their secrets, which tools and scopes use them, who last changed them, and changes a key once for every binding on "latest". No value is shown, even to its owner (to confirm).
  5. **Secrets only**: a person's plain values stay per tool (D-097).
  6. This **amends the setup spike's decision 5** (setup never per environment): the default stays tool-wide, a per-branch or per-environment binding is an override.
- **Why**: the owner wants one place to change a key, the same key across several tools and reconnections, a visible history of who set what, and an admin who can help without reading.
- **Rejected**: matching secrets across tools by field name (a name is not identity); binding silently (a tool could harvest keys); one row per tool with a copy of the value (changing a key would mean editing every copy); showing a value to its owner (it would have to be retrievable).
- **Done (ticket 1, the model)**: migration `0027_secret_registry` creates `person_secrets`, `person_secret_versions` (each with the `aad` it was sealed with) and `secret_bindings` (scope `*`, `production`, `preview` or `preview:<branch>`, with an optional pin) and converts every `user_secrets` row in SQL to a secret, its version 1 (`via: legacy`) and a tool-wide binding, without opening the value; `user_secrets` is kept, unused, until a later migration drops it. The four methods keep their names: `setUserSecret` adds a **version** of the tool-wide binding's secret (or makes the secret and the binding) and takes `by` and `via` (`setup`, `admin`) for the history; `readUserSecrets(tool, person, served?)` resolves the most specific binding for where the call is served (`preview:<branch>`, `preview`, `production`, `*`) and its pinned or latest version; `userSecretHolders` and `revokeUserSecrets` work on bindings, and a revocation deletes a secret only if it unbound it and nothing else uses it. Removing a member deletes their registry. The gateway passes no `served` yet, so every call resolves `production` then `*`, as before. Nothing the tool or the gateway does changed.
- **Not done**: the offer at setup and `kind` (ticket 2), the "My secrets" page (3), the admin's route and audit line (4), branch scopes in the gateway and on the page (5), re-sealing (6), dropping `user_secrets` (7). Two concurrent sets of the same field can collide on the version number: the second fails and is retried by the person. Seven tickets are in the spike, not created.
- **Applied in**: `docs/spikes/secret-registry.md`; `packages/registry/src/modules/secrets/{migrations,store}.ts`, `modules/members/store.ts`.
