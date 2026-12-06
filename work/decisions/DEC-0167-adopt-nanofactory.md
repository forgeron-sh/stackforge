+++
id = "DEC-0167"
title = "The repository plans and records its work with Nanofactory 0.3.0, in work/"
status = "proposed"
kind = "process"
gain = "One place for decisions, deliveries, missions and tickets, in files an agent reads and edits in the same pull request as the code; numbers kept, so a later move to Minifactory imports work/ as it is."
risk = "Two histories to read for a while (docs/reframing.md and docs/DECISIONS.md as written, work/ from now on); the GitHub milestones and labels a person might have expected are gone."
size = "M"
size_means = "One migration pull request of documents and repository rules; no code behaviour changes."
review_if = "Missions are not written from work/ within the active delivery, or the log shows the same cause of lost time twice."
from = "human"
superseded_by = ""
amended_by = []
+++

## Context

The repository declared a GitHub model of work in `docs/reframing.md` §5 and set it up in R-03 (#248): issue forms (Feature, Task, Spike), labels (`layer:*`, `mode:afk`, `mode:hitl`, `ready-for-agent`, `needs-human`, `spike`), milestones M0 to M7 in `.github/milestones.md`, and the matching rules in `AGENTS.md` and `CONTRIBUTING.md`. It was never used: no issue was opened. The work lived in `docs/DECISIONS.md` (D-001 to D-166), the roadmap of `docs/reframing.md` §6, `docs/spikes/` and `docs/handoff/`.

On 2026-12-05 the owner asked to port the Nanofactory method into this repository, by migration, keeping the numbers.

## Decision

The repository adopts Nanofactory 0.3.0 (`.nanofactory/METHOD.md`, managed by the `nanofactory` layer):

1. Decisions are files in `work/decisions/`. `D-nnn` became `DEC-0nnn` with the same number; each file keeps the entry's text and says `Former id: D-nnn`. `docs/DECISIONS.md` is a pointer and is no longer updated.
2. The milestones of `docs/reframing.md` §6 are deliveries `DLV-0001` (M0) to `DLV-0008` (M7), with their items and their ids; `work/plan.md` holds the order, and DLV-0001 is `active`.
3. A slice becomes a mission (`work/missions/`); its AFK or HITL mode becomes the mission's `mode` (`afk`, `hitl`). Open questions, including the open HITL items, are `QST` tickets in `work/tickets/`.
4. The issue forms other than `bug.yml` (and `config.yml`), `.github/labels.yml` and `.github/milestones.md` are removed. Bugs are still GitHub issues.
5. `docs/reframing.md`, `docs/spikes/` and `docs/handoff/` stay where they are.

## Options set aside

- Keep the GitHub model and start using it: it was declared and never used; issues, labels and milestones live outside the repository, apart from the code and the decisions.
- Keep `docs/DECISIONS.md` as one growing file beside `work/`: two places for the same kind of record.
- Renumber the decisions from DEC-0001: every reference to D-nnn in the code, the docs and the spikes would break.

## Consequences

- Decisions this would replace or amend, left unedited until the owner rules on this one:
  - No accepted decision set up the GitHub issue model: it came from `docs/reframing.md` §5 (a proposal) and was applied by R-03 (#248) without a decision of its own. This decision replaces that section's model.
  - DEC-0001 (D-001) adopted the issue and PR templates of siages: this would amend it (only the bug form and the PR template stay).
  - The rules at the top of the former `docs/DECISIONS.md` (append an entry, set an old one's status to "Replaced by D-0xx") are replaced by the decision states of `.nanofactory/METHOD.md` section 3: only a human changes a status.
- Until this decision is accepted, the migration stands on the owner's instruction of 2026-12-05 and can be reverted.
- Statuses that did not map cleanly are QST-0001 to QST-0007.

## Delta

- `+ CNV-0001` Work is planned and recorded in `work/` with Nanofactory 0.3.0; decisions are `work/decisions/DEC-nnnn-*.md`, `D-nnn` is `DEC-0nnn`.
