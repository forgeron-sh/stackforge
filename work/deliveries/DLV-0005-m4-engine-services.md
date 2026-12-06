+++
id = "DLV-0005"
title = "M4 Engine services"
status = "planned"
goal = "What makes separate tools one product."
origin = "human"
initiative = ""
plan = "DEC-0165"
appetite = ""
+++

Milestone M4 of `docs/reframing.md` §6, carried over as it stood on 2026-12-05.

What makes separate tools one product.

## Exit criteria

- [ ] What makes separate tools one product: the doc gives no other criterion than its items.

## Risks

None named in `docs/reframing.md` §7.

## Roadmap items

The roadmap items of the milestone, with their id, mode (AFK: an agent finishes alone; HITL: a person takes a named decision) and, when done, their pull request. Past items have no mission file. A mission written for an open item names its id; the delivery's missions are those whose `delivery` field names it.

- [ ] E-01 · AFK — Bridges, events: versioned schemas, the outbox, cross-tool subscription
- [ ] E-02 · HITL — Bridges, links: `defineLink`, the link store, graph read with permission checks
- [ ] E-03 · HITL — `@forgeron/metering`: usage events, the unit, budgets and their enforcement
- [ ] E-04 · AFK — `@forgeron/ai-gateway`: the interface, `ctx.ai`, keys, budgets, allow-lists; the Cloudflare backend
- [ ] E-05 · AFK — The AI gateway's Anvil backend
- [ ] E-06 · AFK — `@forgeron/kernel`: activity timeline and attachments
- [ ] E-07 · AFK — `@forgeron/kernel`: search, custom fields, sequences
- [ ] E-08 · HITL — `apps/shell`: frame, navigation, inbox, installed tools, from the `console-home` mock
- [ ] E-09 · AFK — `apps/shell`: administration — members, teams, access, vault, usage and budgets, audit
- [ ] E-10 · HITL — Record-level permissions: the model and its check on every interface
- [ ] E-11 · AFK — Sync connectors: the frame, and Microsoft 365 contacts as the first
- [ ] E-12 · AFK — Pilots bridged: a link and an event between CRM and Tasks, Notes attached to both, one AI call through the gateway with a budget
- [ ] E-13 · AFK — Observability, collection: logs, errors, time per call and traces, per tool and channel, on both providers, behind the `observability` contract
- [ ] E-14 · AFK — `apps/shell`: the Observability and Usage screens of the `console-home` mock (calls, time per call, errors, logs; consumption and budgets by team and tool)

## Out of scope

The suite tools themselves (DLV-0006).
