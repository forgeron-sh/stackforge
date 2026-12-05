+++
id = "DEC-0166"
title = "First-party tools stay in `templates/`; `tools/` is the layout of a customer's workspace repository"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = []
+++

Former id: D-166

- **Date**: 21/11/2026 · **Status**: Active · Amends D-165 point 3 and D3 of [`reframing.md`](../../docs/reframing.md); R-05 is dropped
- **Decision**: the tools we ship stay under `templates/` in this repository; `templates/` is not renamed and `dashboard` is not dropped. `tools/<name>/` remains the layout `forgeron init` creates in a customer's workspace repository (D-165 point 8). The two names no longer have to match.
- **Why**: the owner chose to keep the name `templates/`. It already carries the meaning of a starting point that a customer takes and adjusts (D-165 point 7), and no rename is needed for the suite to be the first user of the framework.
- **Consequences**: the layer tags of R-06 and the dependency rules treat `templates/*` as the suite layer; `knip`, CI and the scaffold keep their `templates/` paths. The documents in `docs/next/` that said "our own repository follows the same layout under `tools/`" are corrected.
- **Not done**: the wording "template" and "tool" are still used for the same thing in places; to settle when the catalog is built.
