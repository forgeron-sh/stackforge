+++
id = "DEC-0071"
title = "The members, invitations and membership settings routes are served by Hono, the first write routes from the contract"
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

Former id: D-071

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **First write-route PR** (FOR-153, step 6 of the spike's migration order; the ticket's "members and invitations" and "membership settings and allowed domains" are one handler and one set of tests, so they move together): `GET /api/members`, `PATCH` and `DELETE /api/members/<id>`, `POST /api/invitations`, `DELETE /api/invitations/<email>`, `GET` and `PUT /api/membership-settings` (all for admins, D-049) are route objects in `packages/platform-contract` (`members.ts`) served from `apps/gateway/src/platform/members.ts`; `console-api/members.ts` is deleted.
  2. **Same behaviour, checked through the whole gateway**: `gateway-email.test.ts` and `gateway-pages.test.ts` (members, invitations, settings, the invitation mail and its link) pass unchanged. The registry still writes the audit line in the same batch as the change (`setMemberRoles`, `removeMember`, `inviteMember`, `revokeInvitation`, `setMembershipSettings` take the actor): the handlers only call them. The registry's refusals map as before (`NOT_FOUND` 404, `INVALID` 400, any other 409). Names are trimmed, an email is trimmed and lower-cased, an invitation lasts 14 days, `notified` says whether the mail went (the gateway hands `notify` over as before), and the 400 messages are the old ones, given per route (`` `roles` is a list of role names. ``, `` `email` and `roles` (a list of role names) are required. ``, `` `domains` is a list of domains; `defaultRole` a role name or null. ``).
  3. **The JSON-only rule is the shell's**: a `PATCH`, `POST` or `PUT` that is not `application/json` is `415 Send JSON.`, after the 401 and 403, as in the old handler; `DELETE` takes no body and no check. The shell's `env` now carries `installDomains`, `now()` and `notify`.
  4. **Not the same**: any other method on these paths is `405` before anyone is asked who they are (it was `405` after the 401 and 403); the schemas validate the shape of the body before the registry is asked (the old checks did too, by hand), and a body that is JSON but not an object is the same `400`.
  5. **Tests**: `platform/members.test.ts` adds the shared 401/403/415/400 matrix for the seven routes (with their messages and invalid bodies), and the cases the matrix does not cover (settings from the install, trimming, 404s, the invitation's shape).
- **Not verified**: the invitation mail was not sent by a real mail service (the gateway tests use the console mail sender); the console was not run against this build; no real D1; the document was not checked with an OpenAPI validator.
- **Applied in**: FOR-153 (members, invitations, membership settings); `packages/platform-contract/src/members.ts`, `apps/gateway/src/platform` (`members.ts`, `app.ts`, `test-app.ts`, `members.test.ts`), `apps/gateway/src/gateway.ts`.
