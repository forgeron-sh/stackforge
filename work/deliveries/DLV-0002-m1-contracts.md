+++
id = "DLV-0002"
title = "M1 Contracts"
status = "planned"
goal = "A tool's manifest names no Cloudflare product, every wave-1 resource works on a deployed tool, and the suite proves a provider."
origin = "human"
initiative = ""
plan = "DEC-0165"
appetite = ""
+++

Milestone M1 of `docs/reframing.md` §6, carried over as it stood on 2026-12-05.

A tool's manifest names no Cloudflare product, every wave-1 resource works on a deployed tool, and the suite proves a provider. Today only the database does (§0); this milestone is the first implementation of the five others. The specifications are drafted in [`contracts/`](../../docs/contracts/README.md).

## Exit criteria

- [ ] A tool's manifest names no Cloudflare product.
- [ ] Every wave-1 resource works on a deployed tool.
- [ ] The suite proves a provider.

## Risks

From `docs/reframing.md` §7, risk 4: **Contract drift between providers.** The conformance suite against real Cloudflare (C-07) is not optional.

## Roadmap items

The roadmap items of the milestone, with their id, mode (AFK: an agent finishes alone; HITL: a person takes a named decision) and, when done, their pull request. Past items have no mission file. A mission written for an open item names its id; the delivery's missions are those whose `delivery` field names it.

- [ ] C-01 · HITL — Settle the open questions of the six contracts in `docs/contracts/` (queue outbox, one schedule trigger on the gateway, gateway-signed blob links, secrets per channel, `ttl` floor, no read sessions); mark each contract accepted
- [ ] C-02 · AFK — `@forgeron/contracts`: wave-1 interfaces and error codes, as accepted
- [ ] C-03 · AFK — `@forgeron/conformance`: the suite, one test per guarantee id, run against workerd in CI
- [ ] C-04 · AFK — `@forgeron/provider-cloudflare`; `runtime` takes a provider; the compiler's generated entry passes every declared resource, not only `env.DB`
- [ ] C-05 · HITL — Manifest contract 4: neutral resource vocabulary, migration of the tools, `sdk.md` updated
- [ ] C-06 · AFK — `kv` and `blob` on Cloudflare: `ctx.cache` and `ctx.files` work on a deployed tool; size and type limits enforced
- [ ] C-07 · AFK — `queue` on Cloudflare: provisioning, consumer, ack, retry, dead letters, with the outbox
- [ ] C-08 · AFK — `schedule` on Cloudflare: tasks fire on a deployed tool; the daylight-saving bug fixed
- [ ] C-09 · AFK — `secret`: values reach a deployed tool; a permanent channel has its own secrets
- [ ] C-10 · AFK — A probe Worker and a scheduled job that run the suite against real Cloudflare
- [ ] C-11 · AFK — Site: the resources shown as available match what is; `Soon` on the rest until C-06 to C-09 land
- [ ] C-12 · HITL — Wave 2 specifications and interfaces: `realtime`, `workflow`, `ai`, `email`, `observability`
- [ ] C-13 · AFK — Pilots on contracts: CRM ported, Notes and Tasks created small; between them they use every wave-1 resource on a deployed channel

## Out of scope

Anvil (DLV-0003) and framework 2 (DLV-0004), which start once this delivery has frozen the manifest.
