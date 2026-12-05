+++
id = "DEC-0165"
title = "Forgeron is a platform for internal tools on its own contracts; one workspace repository; Anvil runs it outside Cloudflare"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0166"]
+++

Former id: D-165

- **Date**: 21/11/2026 · **Status**: Active · Reverses D-114 for first-party tools; extends D-009 with a fourth hosting mode; keeps D-085 · Detail in [`reframing.md`](../../docs/reframing.md), [`next/`](../../docs/next/README.md) and [`contracts/`](../../docs/contracts/README.md)
- **Decision**, eight points taken by the owner the same day:
  1. **Positioning**: Forgeron is a platform for internal tools. The word ERP is not used, inside or on the site; accounting is a non-goal. The unit is the tool.
  2. **`apps/console` is deleted.** The gateway serves a placeholder until `apps/shell` exists; the admin MCP and the CLI cover every admin action meanwhile.
  3. **First-party tools live in this repository** (amended by D-166: they stay in `templates/`, not `tools/`).
  4. **One runtime of our own, `anvil`, with two profiles**: `anvil dev` on a laptop, `anvil serve` on a customer's server. Same code paths, different configuration.
  5. **Anvil supervises `workerd`, one process per tool, started on demand and stopped when idle; Anvil's Rust services hold the data.** ([`next/runtime.md`](../../docs/next/runtime.md))
  6. **Licences**: D-085 stands; Anvil is AGPL-3.0 with the platform; the site says both licences.
  7. **A catalog tool reaches a workspace by Add (installed as published) or Fork (a pull request writes its source into the workspace's repository)**; an update of a forked tool is a proposed merge. ([`next/distribution.md`](../../docs/next/distribution.md))
  8. **Two repository shapes are supported and one is taught**: a workspace repository holding all of a company's tools is what `forgeron init` creates; a standalone repository stays possible for a tool that stands apart. ([`next/framework.md`](../../docs/next/framework.md))
- **Also decided, as the frame of the above**: a tool and the engine reach a platform only through a contract (`@forgeron/contracts`: an interface, numbered guarantees, a conformance suite run against every provider); a tool reaches another tool only through a bridge (a call, an event, a link, a sync).
- **Why**: the landing sells a result (pick a tool, shape it, ship it) that the SDK-first documents and the Cloudflare-only engine do not carry. A company's needs become internal tools, written or adjusted by agents; keeping them in one repository is what lets them agree. "ERP" promises a ledger we do not build and contradicts the landing's own opening. Contracts are what let the same tool run on Cloudflare and on a customer's machine. For point 5, three studies run the same day ([`spikes/runtime-workerd.md`](../../docs/spikes/runtime-workerd.md), [`spikes/runtime-deno-bun.md`](../../docs/spikes/runtime-deno-bun.md), [`spikes/runtime-landscape.md`](../../docs/spikes/runtime-landscape.md)): `workerd` is the runtime Cloudflare runs, starts in 14 ms, and a process per tool is the only arrangement in which a looping tool was stopped without the others.
- **Rejected**: calling the product an ERP or a suite; a second, lighter runtime for development (two code paths, one untested); a shared `workerd` process (one infinite loop froze every tool and the process ignored `SIGTERM`); Deno (its team joined Cloudflare on 9 October 2026 and ends the runtime's development after a year); Bun as the base (no isolation, no memory cap, and every difference from Workers ours to find) — kept as the fallback; embedding V8 ourselves; installing catalog tools only as packages (bounds what a team may change).
- **Not done**: none of it is built. The roadmap and its issues are in `reframing.md` §6. Measurements were taken on one macOS laptop, not on Linux nor under load. Of the six wave-1 resources only the database reaches a deployed tool today; the contracts' open questions are to be settled before their issues start (C-01). The landing's opening is to be rebuilt around disparate tools instead of the fall of an ERP (R-07).
