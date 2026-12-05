+++
id = "DEC-0041"
title = "Sign-in presets for Entra ID and Google live in the platform D1 and the console API; SAML is deferred; consent is self-service"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0050"]
+++

Former id: D-041

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**:
  1. A workspace's sign-in provider is a row of `identity_providers` (migration 0015, secret sealed with `SECRETS_KEY`), edited by an admin through `GET|PUT|DELETE /console-api/api/identity-provider`. The answer never contains the secret (`hasSecret`); a `PUT` without `clientSecret` keeps the one stored. A saved provider wins over the `OIDC_*` bindings, which remain the fallback (a gateway installed by `platform install` keeps working); removing it returns to them.
  2. Three kinds, all OIDC (D-019): `oidc` (any issuer), `entra` and `google`. `entra` needs the directory (tenant) id as a GUID (`common`, `organizations` and `consumers` are refused: they would admit other directories), derives the issuer `https://login.microsoftonline.com/<tenant>/v2.0`, requires the `tid` claim to equal it, and reads the email from `preferred_username` (the UPN: `email` is an optional claim) and the groups from `groups`. `google` needs the Workspace domain, uses the issuer `https://accounts.google.com`, requires the `hd` claim to equal it, and sends `hd` to the account chooser as a hint only. `emailClaim` and `groupsClaim` override the defaults. Any kind: an `email_verified: false` ID token is refused.
  3. `groupRoles` maps a group to a role. A person in a mapped group is admitted and gets those roles at their first sign-in; roles are then read from the registry as before (D-027), so a later change of group at the provider does not change them.
  4. The OAuth clients of delegated connectors (`connector_clients`, one per workspace and connector type, secret sealed) are edited through `GET|PUT|DELETE /console-api/api/connector-clients[/<type>]`. The consent routes are mounted under the console API: `GET …/tools/<t>/environments/<e>/consent/<name>` starts, `GET /console-api/api/consent/callback` completes, `GET …/consent` lists the person's own consents, `DELETE …/consent/<name>` withdraws one; the admin's `GET|DELETE …/connections[/<user>/<connector>]` lists and revokes (FOR-79). Scopes come from the tool's manifest, never from the request.
  5. SAML was **not built here**; it is built in D-050, which replaces this point. Verifying a SAML response in a Worker needs XML canonicalization (exclusive C14N) and XML signature validation with no DOM and no `node:*`; hand-rolling it is the classic source of signature-wrapping vulnerabilities, and a dependency heavy enough to do it safely does not fit the gateway's neutral bundle (D-028). Entra ID, Google Workspace, Okta and most SAML identity providers also speak OIDC, so OIDC stays the supported path.
- **Why**: D-019 left "the per-workspace provider configuration" undone; presets turn the two named providers into a few fields and make the restriction that keeps other organisations out mandatory instead of optional.
- **Rejected**: multi-tenant Entra (`common`): the issuer is templated per tenant and every directory could sign in; Google without `hd`: any Google account would pass the provider; groups as live roles (needs a role sync and revocation, not designed); a SAML parser written here.
- **Know**: the Entra `groups` claim carries group ids and is replaced by a link when a person is in too many groups (overage): such a person then has no groups and gets no role from the mapping. The UPN of Entra can differ from the mailbox address, which matters for `MEMBER_EMAIL_DOMAINS`.
- **Not done / not verified**: no real Entra or Google sign-in and no real connector consent was tried (simulated providers only: the claim names and issuers come from the providers' documentation, not from a live tenant); SAML (done in D-050); the callback of a consent answers JSON, not a page of the console; the console has no screen for these routes; the run-time use of `accessToken` by a connector's session (`ConnectorSession.token()`) in a tool Worker, and sharing the identity with MCP (FOR-107), are not part of this change; a provider change is not recorded in the audit log.
- **Applied in**: FOR-82, FOR-79; `packages/registry` (`0015_identity_config`, `identity-config.ts`), `apps/gateway/src/identity/presets.ts`, `console-api/identity.ts`, `consent/consent.ts`.
