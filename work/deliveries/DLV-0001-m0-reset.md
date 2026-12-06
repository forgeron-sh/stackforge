+++
id = "DLV-0001"
title = "M0 Reset"
status = "active"
goal = "The repository says what we are building, and the old surface is gone."
origin = "human"
initiative = ""
plan = "DEC-0165"
appetite = ""
+++

Milestone M0 of `docs/reframing.md` §6, carried over as it stood on 2026-12-05.

The repository says what we are building, and the old surface is gone.

## Exit criteria

- [ ] The repository says what we are building.
- [ ] The old surface is gone.

## Risks

From `docs/reframing.md` §7, risk 5: **Deleting the console before the shell exists.** Accepted; the admin MCP covers it meanwhile.

## Roadmap items

The roadmap items of the milestone, with their id, mode (AFK: an agent finishes alone; HITL: a person takes a named decision) and, when done, their pull request. Past items have no mission file. A mission written for an open item names its id; the delivery's missions are those whose `delivery` field names it.

- [x] R-01 · HITL · #243 — Done: D-165 records the eight decisions
- [x] R-02 · AFK · #244 — Delete `apps/console`; the gateway serves a placeholder; build, CI, release artifact and knip follow; `console-ux.md` archived
- [x] R-03 · AFK · #248 — Issue forms, labels, types, milestones as in §5; `CONTRIBUTING.md` and `AGENTS.md` carry the rules; install and set up the skills
- [ ] R-04 · HITL — Rewrite `README.md`, `white-paper.md` and `ARCHITECTURE.md` to the five layers; fix the licence line on the site
- [ ] R-05 · dropped · #245 — Dropped (D-166): `templates/` keeps its name
- [x] R-06 · AFK · #246 — Add layer tags to every `moon.yml` and the dependency rules of §4.2 with their self-tests
- [ ] R-07 · HITL — Rebuild the landing's opening around a company on disparate tools; decide what becomes of `/wild-erp`
- [x] R-08 · AFK · #247 — Bring the prototypes' charter (`BRIEF.md`) and sources into the repository beside `docs/prototypes/`, so an agent building from a mock can read the rules it was drawn by

## Out of scope

The contracts and everything after them (DLV-0002 onwards).
