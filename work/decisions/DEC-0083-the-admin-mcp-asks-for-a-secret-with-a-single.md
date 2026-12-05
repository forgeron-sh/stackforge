+++
id = "DEC-0083"
title = "The admin MCP asks for a secret with a single-use link to a console page; it never takes or sees the value"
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

Former id: D-083

- **Date**: 06/11/2026 · **Status**: Active
- **Decision** (FOR-163, `docs/sdk.md` §17):
  1. **Tool**: `secret_request` (developer) takes a tool, an environment (`preview` or `production`) and a secret name, and returns `{ url, expiresAt, note }`. Its input is strict (a `value` is refused) and it has no value in its output: the link only.
  2. **Link**: `https://<workspace>.<base>/secret-request#<token>`, 32 random bytes in base64url. The token is in the **fragment**, which a browser never sends to a server, so no gateway, proxy or CDN log holds it; the page reads it, removes it from the address bar and the history, and sends it in a body.
  3. **Record** (`secret_requests`, migration `0023`, secrets module): the SHA-256 hash of the token (never the token), the tool, the environment, the name, the person it was issued to, `expires_at`, `used_at` and a `claim`. It lives **15 minutes** and works **once**.
  4. **Routes** (`platform-contract/secret-requests.ts`): `POST /api/tools/{tool}/environments/{env}/secrets/{name}/request` (developer or admin; takes no body, answers `201 { url, expiresAt }`), `POST /api/secret-requests/lookup` (what a link is for, spends nothing) and `POST /api/secret-requests/fulfil` (sets the value). The last two are for any signed-in member: the link, not the role, is the right, and it is bound to one person.
  5. **Bound to the person**: lookup and fulfil answer `404` (the same body) for a link that is unknown, another person's, another workspace's or already used, and `410` for an expired one, so a link does not say that it exists to someone else and a wrong person does not spend it. They also need the **session** of that person: a CLI token of the same person (the admin MCP's credential) is refused with `401`, so that a program holding it cannot type a value in the person's place.
  6. **One batch**: fulfilling is one `d1.batch` of three statements: the claim (a conditional `UPDATE`: not used, the right person, not expired, with a fresh `claim`), the sealed secret and the audit line, the last two written **only if this batch holds the claim** (`INSERT … SELECT … WHERE EXISTS`, and `auditStatement` takes an optional `onlyIf`). Two parallel uses cannot both set a value, and a use never leaves a secret without its line, or a line without its secret. The value is sealed before the batch, so a registry without a key refuses before it spends the link.
  7. **Audit** (kind `access`, subject `secret:<NAME>`, detail `{ event: "secret-requested" | "secret-set", environment }`): one line when the link is asked for (with `via` "Forgeron MCP" when it came through the MCP) and one when the secret is set. Neither holds a value or a token. The kind `access` is reused: a new kind would rebuild the audit table.
  8. **Console**: `/secret-request` (`features/secrets`), reached by the link only (no sidebar item): it says which tool, environment and secret, takes the value in a masked field, sends it in a body and, on success, empties the field and shows no value.
- **Why**: the admin MCP is where an instruction slipped into a document could turn into an action, and a value typed in a conversation goes through Claude, its logs and its context. A link keeps the value between the person's browser and the gateway; the person is the one who types it.
- **Rejected**: the token in the path or the query (it reaches access logs and referrers); a link not bound to a person (anyone who sees it could set the value); a link that survives its first use, even a failed one that was the right person's (a use that fails after the claim, such as a database error, burns the link: a new one is cheap); a `value` argument on the MCP tool, even redacted; a new audit kind.
- **Known, not changed**: the registry takes `now` from its clock, so the expiry is the gateway's clock; a link that was spent by a batch that failed after the claim cannot happen (one batch), but a registry error before it leaves the link unspent. The existing `PUT …/secrets/{name}` (admin, value in the body) is unchanged and is not used by the MCP.
- **Not verified**: no browser was driven: the page is tested in jsdom, and the sign-in detour (a signed-out person opens the link, signs in, and must open it again, because sign-in does not bring them back to the fragment) was not tried; no deployed gateway; no real MCP client.
- **Applied in**: `packages/registry/src/modules/secrets/{store,migrations,types}.ts`, `kernel/kernel.ts`, `migrations.golden.json`; `packages/platform-contract/src/secret-requests.ts`; `apps/gateway/src/platform/secret-requests.ts`, `apps/gateway/src/admin-mcp/tools.ts`; `apps/console/src/features/secrets/`; `docs/sdk.md` §17.
