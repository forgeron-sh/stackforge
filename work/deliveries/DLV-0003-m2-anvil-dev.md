+++
id = "DLV-0003"
title = "M2 Anvil dev"
status = "planned"
goal = "`forgeron dev` runs a workspace on Anvil, offline, and the conformance suite is green on it."
origin = "human"
initiative = ""
plan = "DEC-0165"
appetite = ""
+++

Milestone M2 of `docs/reframing.md` §6, carried over as it stood on 2026-12-05.

`forgeron dev` runs a workspace on Anvil, offline, and the conformance suite is green on it. The design is [`next/runtime.md`](../../docs/next/runtime.md): workerd supervised, one process per tool, started on demand (D5).

## Exit criteria

- [ ] `forgeron dev` runs a workspace on Anvil, offline.
- [ ] The conformance suite is green on it.

## Risks

From `docs/reframing.md` §7, risk 2: **The engine on Anvil (A-06).** Tools port easily; the gateway uses Cloudflare-specific pieces. This is the least known part of the plan and is spiked early.

## Roadmap items

The roadmap items of the milestone, with their id, mode (AFK: an agent finishes alone; HITL: a person takes a named decision) and, when done, their pull request. Past items have no mission file. A mission written for an open item names its id; the delivery's missions are those whose `delivery` field names it.

- [ ] A-01 · HITL — Verify on Linux x64 and arm64 what the spike measured on macOS, and the five points of `next/runtime.md` §8; go or no-go on the pinned workerd
- [ ] A-02 · AFK — `anvil-supervisor`: pinned workerd download checked against our own hash, one configuration and one process per tool, start on demand, idle stop, memory cap, watchdog with `SIGKILL`
- [ ] A-03 · AFK — `anvil-front` and the router: a request wakes a stopped tool and is held meanwhile; WebSockets survive
- [ ] A-04 · AFK — `anvil-host`: `database` over D1's protocol on SQLite files, one per tool and channel; `provider-anvil` builds `env`
- [ ] A-05 · AFK — `anvil-host`: `kv`, `blob`, `secret`
- [ ] A-06 · AFK — `anvil-jobs`: `queue` and `schedule`, delivered by calling the tool
- [ ] A-07 · AFK — `hosting` gains the `anvil` mode; `forgeron dev` runs the whole workspace on it; the `local` mode is removed
- [ ] A-08 · HITL — The gateway and registry run on Anvil: a portable OAuth provider in place of `workers-oauth-provider`, restore points, the realtime object
- [ ] A-09 · AFK — Chaos mode: redelivery and delayed reads behind a flag
- [ ] A-10 · AFK — Release: cross-compiled binaries, checksums, `npx forgeron` fetches the right one
- [ ] A-11 · AFK — `realtime` and `workflow` on Anvil
- [ ] A-12 · AFK — Pilots on Anvil: the three bundles built for Cloudflare run unchanged, and their tests pass on both targets

## Out of scope

Serving workloads with Anvil (DLV-0007).
