+++
id = "DEC-0163"
title = "`ui` and its gallery show only `ui`: shaders, editors, pages and marketing leave the gallery; the demos will be templates"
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

Former id: D-163

- **Date**: 21/11/2026 · **Status**: Active · Builds on D-149, D-162
- **Decision**: the gallery (`ui.forgeron.sh`) shows identity, atoms, charts, blocks and serves the `/r/` registry; nothing else. The Shaders, Editors, Pages and Marketing tabs are removed with their demos, styles and dependencies (`@forgeron/blueprint`, `canvas`, `draw`, `flow`, `richtext`, `libraries` are no longer the gallery's). The products are shown as templates, developed as such and used as the demos; no `examples` package, no Pages tab.
- **Shaders**: `@forgeron/ui` no longer wraps the pixel effects (`DitherField`, `FieldShader`, `DitheredImage`, `Hearth`, `PixelReveal` and their mounts are removed): no app used them, the sites mount the effects from `@forgeron/shaders/dom`. `ui` keeps `textRows` (next to `PixelText`) and the Bayer matrix for the logo; the reveal's rules moved to the lab, its only user.
- **Marketing blocks** stay in `@forgeron/ui` (the sites use them) but are no longer shown nor served under `/r/`.
- **Gallery navigation**: Astro's client router swaps the page without a full load; the sidebar persists (`transition:persist`), marks the page shown, and brings its entry into view only when hidden; opened from a link, the entry sits in the middle.
