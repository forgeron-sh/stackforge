+++
id = "DEC-0005"
title = "Build, version and release are three distinct notions"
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

Former id: D-005

- **Date**: 22/10/2026 · **Status**: Active
- **Decision**: a **build** is produced on every push (identified by the commit); the semver **version** only changes with `forgeron release`; what is deployed carries both (`v1.5.0+a41f9e0`).
- **Why**: the spec said both "every push creates a version" and "the version only changes with `forgeron release`".
- **Applied in**: `sdk.md` §1 and §16 ("Build, version, release").
