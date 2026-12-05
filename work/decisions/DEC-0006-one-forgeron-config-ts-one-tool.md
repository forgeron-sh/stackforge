+++
id = "DEC-0006"
title = "One `forgeron.config.ts` = one tool"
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

Former id: D-006

- **Date**: 22/10/2026 · **Status**: Active
- **Decision**: in a repository, every folder that contains a `forgeron.config.ts`, at any depth (excluding `node_modules`), is a tool. Two tools in the same repository cannot have the same `name`.
- **Why**: the CLI, the GitHub Action and the console discover tools without any other declaration.
- **Applied in**: `sdk.md` §2.
