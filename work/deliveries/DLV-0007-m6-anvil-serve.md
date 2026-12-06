+++
id = "DLV-0007"
title = "M6 Anvil serve"
status = "planned"
goal = "Anvil serves workloads, not only development (to confirm)."
origin = "human"
initiative = ""
plan = "DEC-0165"
appetite = ""
+++

Milestone M6 of `docs/reframing.md` §6, carried over as it stood on 2026-12-05.

## Exit criteria

- [ ] The doc gives no goal sentence; the placeholder of the former `.github/milestones.md` is to confirm (see the QST tickets in `work/tickets/`).

## Risks

None named in `docs/reframing.md` §7.

## Roadmap items

The roadmap items of the milestone, with their id, mode (AFK: an agent finishes alone; HITL: a person takes a named decision) and, when done, their pull request. Past items have no mission file. A mission written for an open item names its id; the delivery's missions are those whose `delivery` field names it.

- [ ] V-01 · AFK — `anvil serve`: TLS and ACME, the front, limits
- [ ] V-02 · AFK — Backups: WAL shipping to object storage, snapshots, `anvil restore`, a restore test
- [ ] V-03 · AFK — Install and self-update on a server; `docs/self-host.md` rewritten
- [ ] V-04 · AFK — Observability: traces and logs to OpenTelemetry
- [ ] V-05 · HITL — A written threat model for running tools on workerd without a second boundary

## Out of scope

Forgeron Cloud and untrusted third-party tools on Anvil (DLV-0008).
