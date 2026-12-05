+++
id = "DEC-0051"
title = "A console mail mode writes the sign-in codes to the Worker's logs for test installs; opt-in, never on the cloud"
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

Former id: D-051

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: `platform install --sign-in email --mail console` stores `MAIL_MODE=console`; no `send_email` binding and no `MAIL_FROM` are created or required (`--mail-from` with it is refused). The gateway then uses `consoleMailSender`: one `console.log` line of JSON per code (`{"event":"sign-in code","address":…,"code":…}`) and one per invitation (`{"event":"invitation","address":…,"roles":[…]}`), read with `wrangler tail` or the dashboard logs. Everything else of D-049 stands: the line is written only for an address that is a member, invited, `ADMIN_EMAIL` or of an allowed domain (a stranger gets the same HTTP answer and no line), the code is still stored hashed, single use and rate limited, and `ADMIN_EMAIL` signs in with the logged code. The default stays real mail. The sign-in pages carry one line saying it is test mode.
- **Guard**: the gateway refuses the mode, with an error in the logs and email sign-in off, when it serves the cloud (`DISPATCHER` bound, or `BASE_DOMAIN` is `forgeron.app` or under it); the install refuses `--mail console` for such a domain. Self-host is allowed.
- **Why**: a first install on a zone without Email Sending, or without the Workers Paid plan, still needs the administrator to get in.
- **Know**: anyone who can read the Worker's logs (account members, log sinks) can sign in as any allowed address, administrators included; the code is the only secret logged. Logs may be retained by a sink after the code has expired.
- **Not verified**: no real `wrangler tail` or dashboard log was read.
- **Applied in**: `apps/gateway/src/mail/mail.ts`, `gateway.ts`; `apps/cli/src/commands/gateway-identity.ts`, `platform.ts`; `docs/self-host.md`.
