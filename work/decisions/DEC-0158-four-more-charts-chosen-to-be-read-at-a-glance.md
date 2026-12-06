+++
id = "DEC-0158"
title = "Four more charts, chosen to be read at a glance: columns, waffle, status strip, bullet"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = []
+++

Former id: D-158

- **Date**: 20/11/2026 · **Status**: Active · Builds on D-157
- **Decision**: `packages/ui/src/charts/` gains `ColumnChart` (columns over time), `Waffle` (shares as squares), `StatusStrip` (a history of states, one cell per period) and `BulletChart` (measures against targets), on the same scale, model, series patterns, key and `ChartContainer` reporting as the others. Their arithmetic is in `charts/model.ts`: `dashboardWaffle` (largest remainder, the counts add up to the grid; a present slice keeps a square), `dashboardStatusSummary`, `dashboardBullet`.
- **Why these**: each answers a question the existing set answers badly. Time buckets (deploys per week, runs per hour) read better as columns than as a step line; a share of a whole is easier to count in squares than on a ring; an uptime or run history needs one mark per period; several measures against their targets compare in rows where gauges would not fit.
- **Choices**:
  - Meaning is carried twice, never by colour alone: the column chart pairs a dithered ghost (before) with each column and writes a key (Now, Before, Target); the status strip grows taller and heavier with the state (a low band when operational, a checker when degraded, solid when down); the bullet's bands are dither steps, its share of target is a word (`✓ 114%`).
  - With `highlight`, only the highlighted item is in ember: `dashSeriesIndexes` now gives the others the grey patterns (1, 2, 4, 5) instead of 1 to 5, where 3 is ember dots; this changes the Donut's colours too, as its docs already promised.
  - No segmented meter: `Progress` already has `segments`.
- **Fixed while trying the charts**: the KPI row's hint wraps instead of being cut (`vs la…`); the Chart page's series example no longer shows two keys (StackedBar draws its own, with the patterns that `ChartLegendContent` does not have).
- **Verified**: the four charts in the gallery at 1280, 800 and 375 px (no horizontal scroll), hover and the arrows on the column chart and the strip, the waffle's spotlight, the tooltip in a container; `src/charts/charts.test.ts` (models, layout, keys, tables, meters, keyboard), the gallery's tests (registry included).
- **Applied in**: `packages/ui/src/charts/{column-chart,waffle,status-strip,bullet-chart,model,parts}.ts(x)`, `packages/ui/src/charts/charts.test.ts`, `packages/ui/src/parts-charts.{ts,css}`, `packages/ui/README.md`, `apps/ui-gallery/src/entries/charts.ts`, `apps/ui-gallery/src/examples/{column-chart,waffle,status-strip,bullet-chart,chart}/`.
