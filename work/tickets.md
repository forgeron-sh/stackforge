# Tickets

Every ticket, one row. Prefix by type: `DEF` bug, `RSK` risk, `DBT` debt, `TSK` task, `REQ` request, `QST` question. Non-blocking findings of a mission land here in `triage`; they are sorted when a delivery ends.

States: `triage`, `backlog`, `shaping`, `planned`, `in_progress`, `done`, `wont_do`; `planned`, `in_progress` and `done` follow the mission that lists the ticket in `closes`. A question is `open`, `answered` or `assumed`, and `Blocking` says whether it blocks the active delivery.

QST-0001 to QST-0007 come from the migration of `docs/DECISIONS.md` (2026-12-05): statuses that did not map cleanly; the conservative mapping is in the decision's front matter until the owner answers. QST-0008 onwards come from the open HITL items of `docs/reframing.md` §6 and from what the migration found there.

| Id | Title | Status | Blocking | Priority | Source | Closed by |
| --- | --- | --- | --- | --- | --- | --- |
| QST-0001 | DEC-0033 reads "Active; the pilot parts are replaced by D-055; `POST /promote` is removed by D-125 (`POST /rollback` stays)": is it still accepted (mapped: `accepted`, amended by DEC-0055 and DEC-0125), or superseded, since only rollback is left? | open | no | low | DEC-0033 | |
| QST-0002 | DEC-0045 says Active, but DEC-0112 "supersedes the workflow of D-045": superseded by DEC-0112, or accepted and amended (mapped: `accepted`, amended by DEC-0112)? | open | no | low | DEC-0045 | |
| QST-0003 | DEC-0085 (licences) is "Active, to be confirmed by the copyright holder before the first public release": has the copyright holder confirmed it (mapped: `accepted`)? | open | no | normal | DEC-0085 | |
| QST-0004 | DEC-0104 (the registry of a person's secrets) is still `proposed`, while DEC-0105 to DEC-0111, its steps, are accepted and built: accept it, or keep it proposed? | open | no | normal | DEC-0104 | |
| QST-0005 | DEC-0113: points 1 to 4 replaced by D-125, points 5 to 8 active: accepted and amended (mapped), or split? | open | no | low | DEC-0113 | |
| QST-0006 | DEC-0114 says Active, while DEC-0165 "reverses D-114 for first-party tools": accepted and amended by DEC-0165 (mapped), or superseded? | open | no | low | DEC-0114 | |
| QST-0007 | DEC-0127 is "Replaced in part by D-137" (no workspace roles), which keeps its tool permissions, profiles and exceptions: accepted and amended (mapped), or superseded? | open | no | low | DEC-0127 | |
| QST-0008 | R-04 (HITL): rewrite `README.md`, `white-paper.md` and `ARCHITECTURE.md` to the five layers. Which decision does the owner take, and what is left? The licence line on the site looks fixed by commit `fd23d58` (#243), not verified. | open | yes | high | DLV-0001 | |
| QST-0009 | R-07 (HITL): rebuild the landing's opening around a company on disparate tools; what becomes of `/wild-erp`? | open | yes | high | DLV-0001 | |
| QST-0010 | M5 and M6 have no goal sentence in `docs/reframing.md` §6; the placeholders of the former `.github/milestones.md` ("The first wave of suite tools", "Anvil serves workloads, not only development") are to confirm. | open | no | normal | DLV-0006, DLV-0007 | |
| QST-0011 | C-01 (HITL): settle the open questions of the six contracts in `docs/contracts/` and mark each contract accepted. | open | no | normal | DLV-0002 | |
| QST-0012 | C-05 (HITL): manifest contract 4, the neutral resource vocabulary. | open | no | normal | DLV-0002 | |
| QST-0013 | C-12 (HITL): wave 2 specifications and interfaces (`realtime`, `workflow`, `ai`, `email`, `observability`). | open | no | normal | DLV-0002 | |
| QST-0014 | A-01 (HITL): go or no-go on the pinned workerd, after verifying Linux x64 and arm64 and the five points of `docs/next/runtime.md` §8. | open | no | normal | DLV-0003 | |
| QST-0015 | A-08 (HITL): the gateway and registry on Anvil, a portable OAuth provider in place of `workers-oauth-provider`. | open | no | normal | DLV-0003 | |
| QST-0016 | F-01 (HITL): the spec of `defineModel` and the file conventions, after a grilling session. | open | no | normal | DLV-0004 | |
| QST-0017 | F-07 (HITL): plugins, the typed contribution contract. | open | no | normal | DLV-0004 | |
| QST-0018 | E-02 (HITL): bridges, links: `defineLink`, the link store, graph read with permission checks. | open | no | normal | DLV-0005 | |
| QST-0019 | E-03 (HITL): `@forgeron/metering`, the unit, budgets and their enforcement. | open | no | normal | DLV-0005 | |
| QST-0020 | E-08 (HITL): `apps/shell`, frame, navigation, inbox, installed tools, from the `console-home` mock. | open | no | normal | DLV-0005 | |
| QST-0021 | E-10 (HITL): record-level permissions, the model and its check on every interface. | open | no | normal | DLV-0005 | |
| QST-0022 | V-05 (HITL): a written threat model for running tools on workerd without a second boundary. | open | no | normal | DLV-0007 | |
| QST-0023 | `docs/reframing.md` §7 cites A-06 for "the engine on Anvil" (the gateway is A-08) and C-07 for "the conformance suite against real Cloudflare" (that is C-10): which ids are meant? | open | no | low | DLV-0002, DLV-0003 | |
