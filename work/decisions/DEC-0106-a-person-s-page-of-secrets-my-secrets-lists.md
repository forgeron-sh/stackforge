+++
id = "DEC-0106"
title = "A person's page of secrets: `/my/secrets` lists, changes and deletes them in one place; no value is ever shown (FOR-172, ticket 3 of the registry)"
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

Former id: D-106

- **Date**: 09/11/2026 · **Status**: Active · third step of D-104
- **Decision**:
  1. **Where and who**: `GET`/`POST` `https://<workspace>.<domain>/my/secrets`, a gateway page in the shell of the other pages (same CSP, no script). The **session cookie only**: a token or nobody is sent to `/auth/login?next=/my/secrets`; a POST must come from the page (D-049) and from a session (401 otherwise). It shows only the signed-in person's secrets in this workspace.
  2. **What it shows**: for each secret its name, kind, number of versions, who last changed it in words (**by you**, **by an administrator**, **before versions were kept**), and for each use the tool, the field, the scope in words and whether it follows the latest version or is kept on one. **No value, no prefix, no suffix**: to change a key the person gives a new one (decision b of the spike, confirmed here by default; changing it is the owner's call).
  3. **What a person can do**: a **new version** (the secret's bindings on "latest" use it); **rename**; **delete** (a checkbox is required when tools use it, and they ask again); **change a binding** (another of their secrets, or an earlier version of it, which is read for the check) and **stop a tool using it**; **save a secret no tool uses yet**, with an optional kind. A binding can only be changed if the person has it (tool, field and scope name it); a secret or a version that is not theirs is refused with the same answer as one that does not exist.
  4. **A tool's own check protects the change**: before a new version is kept, or before a tool is bound to another value, the gateway asks **each tool that would get it from now on** (D-101) with the person's setup and the other secrets they already gave it. One that refuses stops the whole change with its message ("hr: Odoo refused this key. Nothing was changed."), and a tool that cannot be reached fails closed. A tool kept on an older version is not asked about a value it will not get.
  5. **Messages**: after a change the page is reloaded with `?done=<key>`; only a fixed list of keys is turned into a message, nothing else from the address is written into the page.
  6. **Audit**: each change writes a line (`secret:created`, `secret:version`, `secret:bound`, `secret:unbound`, `secret:deleted`): the secret's id, the field, the scope, the version, **never a value**, in the same batch as the change. They carry no tool for a secret no tool uses, so they are not in a tool's audit list.
  7. **Registry**: `createPersonSecret`, `addSecretVersion`, `renamePersonSecret`, `deletePersonSecret`, `unbindUserSecret`, and `bindUserSecret` with a scope and a pin (validated: `*`, `production`, `preview`, `preview:<branch>`; a version that exists); `readPersonSecret` can read an earlier version; `listPersonSecrets` also returns the history and each binding's pin. A value typed at a tool's own setup page is the latest again for that binding (its pin is cleared).
- **Why**: the owner wants one place to see and change a key and to see which tool uses which.
- **Rejected**: showing a value to its owner (it would have to stay retrievable); a change that skips the tools' checks (a key that works for one tool and breaks another is the failure this page exists to avoid); letting an administrator open the page for someone else (ticket 4 is the admin's way, with its own audit and the person's view of it).
- **Not done**: a link to the page from the console and from the setup page (the address is documented, nothing points to it yet); the administrator's route (ticket 4); creating a binding from the page for a tool that does not use the secret yet (the setup page of the tool is where a tool is bound); the branch scopes are shown and editable but nothing creates them yet (ticket 5); re-sealing (6); dropping `user_secrets` (7).
- **Not verified**: no browser (forms and `<details>` were read as HTML); no real tool behind the checks.
- **Applied in**: `apps/gateway/src/my-secrets/my-secrets.ts`, `apps/gateway/src/pages/my-secrets.ts`, `gateway.ts`, `compose.ts` (`checkSetup` shared); `packages/registry/src/modules/secrets/store.ts`; `docs/sdk.md` §10.
