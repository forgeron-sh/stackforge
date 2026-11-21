# Milestones and issue types

Declarative reference for [docs/reframing.md](../docs/reframing.md) §5 and §6. A human creates these on GitHub; nothing here is applied automatically. The issues of each milestone (R-01, C-01 and so on) are listed in §6 of that document.

## Issue types

Created once at organisation level (Settings, Issue types). Names are exact.

| Type    | Level   | Use                                       |
| ------- | ------- | ----------------------------------------- |
| Feature | Project | A deliverable, with sub-issues            |
| Task    | Slice   | One agent, one pull request, a day or two |
| Bug     | Bug     | Unexpected behaviour                      |

## Milestones

One per outcome a person can see. The title is `Mn Name`; the description is the sentence under the heading in §6 (M5 and M6 have none there: the one given here is a placeholder to confirm).

| Milestone | Title              | Description                                                                                                                                          |
| --------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| M0        | M0 Reset           | The repository says what we are building, and the old surface is gone.                                                                               |
| M1        | M1 Contracts       | A tool's manifest names no Cloudflare product, every wave-1 resource works on a deployed tool, and the suite proves a provider.                      |
| M2        | M2 Anvil dev       | `forgeron dev` runs a workspace on Anvil, offline, and the conformance suite is green on it.                                                         |
| M3        | M3 Framework 2     | An agent given one sentence adds a model, a view and a bridge to a tool, and the checks tell it when it is wrong.                                    |
| M4        | M4 Engine services | What makes separate tools one product.                                                                                                               |
| M5        | M5 Suite, wave 1   | The first wave of suite tools (to confirm).                                                                                                          |
| M6        | M6 Anvil serve     | Anvil serves workloads, not only development (to confirm).                                                                                           |
| M7        | M7 Later           | Suite waves 2 and 3; Forgeron Cloud on Workers for Platforms with billing; the `actor` and `search` contracts; untrusted third-party tools on Anvil. |

Order: M0, then M1; M2 and M3 in parallel once M1 has frozen the manifest; M4 after M3; M5 after M4 and the shell; M6 after M2; M7 after M5 and M6.

## Applying

```bash
# one per entry of .github/labels.yml
gh label create "layer:engine" --color 1d76db --description "..." --force --repo forgeron-sh/monorepo

# one per milestone
gh api -X POST repos/forgeron-sh/monorepo/milestones -f title="M0 Reset" -f description="..."
```

Setting an issue's type through `gh` is unverified (§5.5, to check in R-03). Until it is, set the type in the web interface; the issue forms set it on creation.
