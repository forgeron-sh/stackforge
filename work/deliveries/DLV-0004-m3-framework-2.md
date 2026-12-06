+++
id = "DLV-0004"
title = "M3 Framework 2"
status = "planned"
goal = "An agent given one sentence adds a model, a view and a bridge to a tool, and the checks tell it when it is wrong."
origin = "human"
initiative = ""
plan = "DEC-0165"
appetite = ""
+++

Milestone M3 of `docs/reframing.md` §6, carried over as it stood on 2026-12-05.

An agent given one sentence adds a model, a view and a bridge to a tool, and the checks tell it when it is wrong.

## Exit criteria

- [ ] An agent given one sentence adds a model, a view and a bridge to a tool.
- [ ] The checks tell it when it is wrong.

## Risks

From `docs/reframing.md` §7, risk 3: **Agent-written customisations breaking on upgrade.** A stable public API, the manifest diff we already have, and customer tools tested against each release.

## Roadmap items

The roadmap items of the milestone, with their id, mode (AFK: an agent finishes alone; HITL: a person takes a named decision) and, when done, their pull request. Past items have no mission file. A mission written for an open item names its id; the delivery's missions are those whose `delivery` field names it.

- [ ] F-01 · HITL — Spec: `defineModel` and the file conventions, written into `sdk.md` after a grilling session
- [ ] F-02 · AFK — `defineModel`: table, validators, default list and form, MCP schema from one definition
- [ ] F-03 · AFK — Load-time validation and the error catalogue: code, file, fix, `--json`
- [ ] F-04 · AFK — `forgeron plan` and `apply`; `--json` and `--yes` on every command
- [ ] F-05 · AFK — `forgeron add` for resources, models, views, jobs
- [ ] F-06 · AFK — `@forgeron/harness`: skills pack, lint rules, `llms.txt`, Markdown docs; the scaffolded `AGENTS.md` points at them
- [ ] F-07 · HITL — Plugins: the typed contribution contract and one real plugin (kanban on any model)
- [ ] F-08 · AFK — Recipes: the format and three recipes (add a field, a renewal page, a weekly digest)
- [ ] F-09 · AFK — Testing harness: in-memory providers, a typed test client, fixtures
- [ ] F-10 · AFK — Pilots on framework 2: CRM, Notes and Tasks rewritten with `defineModel` and the new layout, in a workspace repository shape (`tools/` in the customer's repository)

## Out of scope

Engine services (DLV-0005).
