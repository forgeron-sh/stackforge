+++
id = "DEC-0019"
title = "Workspace sign-in is OpenID Connect with PKCE; the session is a signed `__Host-` cookie"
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

Former id: D-019

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: the gateway signs a person in through the workspace's OIDC provider (authorization code with PKCE `S256`, `state`, `nonce`); Microsoft Entra ID and Google Workspace are OIDC providers. The ID token is accepted only if it is RS256, signed by a key of the provider's JWKS, from the expected issuer, for the client, unexpired, with the expected nonce; the discovery document must name the issuer that was asked. The provider's identity is then mapped to a person of the workspace (`resolvePerson`); a non-member is refused with no session. The session is `__Host-fg_session`: `HttpOnly; Secure; SameSite=Lax; Path=/`, no `Domain`, HMAC-signed, bound to its workspace, with a required lifetime (no default). It is not a tool token: tools take audience tokens (D-015).
- **Why**: `sdk.md` §7, Isolation point 4. `__Host-` stops a sibling subdomain from setting the cookie; binding the session to a workspace stops it from working in another.
- **Not done**: SAML; the per-workspace provider configuration and the person table (the hooks `providerFor` and `resolvePerson` are not backed by the registry); wiring `/auth` into the Worker; session lifetime values; revocation. Proven against a simulated provider only: no real Entra or Google sign-in was tried.
- **Applied in**: `apps/gateway/src/identity/` (`oidc.ts`, `session.ts`, `auth.ts`, `sealed.ts`).
