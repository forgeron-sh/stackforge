+++
id = "DEC-0027"
title = "Members live in the registry; sign-in admits the configured administrator and allowed email domains, nobody else"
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

Former id: D-027

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: the people of a workspace are rows of a `members` table in the platform D1 (`workspace`, `id`, identity-provider `subject`, `email`, `name`, `roles` as JSON), unique per `(workspace, subject)`. At sign-in (`resolvePerson`, D-019) a known `subject` is that member; otherwise an email equal to `ADMIN_EMAIL` becomes a member with the role `admin`, an email whose domain is in `MEMBER_EMAIL_DOMAINS` becomes a member with no role, and anyone else is refused (`403`, no session). One resolver, `createCaller`, turns a session cookie or an audience-bound token issued for the workspace into the member and their roles, read at each call; it serves the console API, the dispatcher's `identify` (seats) and `canPreview` (administrators and developers), and `/deploy-tokens`. A deployment token resolves to nobody. `POST /auth/token {tool, days}` issues a personal token to a signed-in session only (not to another token), 1 to 30 days, for a tool that exists; the lifetime bound is a starting value.
- **Why**: D-019 left `providerFor` and `resolvePerson` unbacked, and roles had no source. The identity provider of a self-hosted install is the company's own, so its issuer and client come from bindings (FOR-120) and a domain allowlist is the simplest admission rule that fails closed.
- **Know**: the email is matched as the provider states it; `oidc.ts` does not check `email_verified`, so a provider that lets people claim unverified emails would admit them. One provider and one admin email for all workspaces of a gateway, which is right for self-host and wrong for a multi-tenant cloud.
- **Rejected**: first person to sign in becomes admin (anyone who reaches the sign-in page of a new workspace would); roles as a claim of the provider (a provider-specific mapping).
- **Not done**: `inPilot` (no pilot group data exists, so pilot is served to nobody); listing, removing or re-roling members; `/auth/cli`, `/auth/cli/token` (D-025 asks for a person's CLI token, but D-015 tokens are bound to one tool, so what audience a CLI token has needs a decision); revocation; `/mcp`, `/api`, `/cli` (FOR-107); preview URLs returned by `POST /deploy` do not carry `@<branch>`.
- **Applied in**: `packages/registry` (`0008_members`), `apps/gateway/src/gateway.ts`, `identity/caller.ts`, `identity/issue.ts`; `docs/self-host.md`.
