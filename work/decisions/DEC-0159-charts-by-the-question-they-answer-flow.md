+++
id = "DEC-0159"
title = "Charts by the question they answer: flow, deviation, distribution, before and after, and events on time charts"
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

Former id: D-159

- **Date**: 20/11/2026 · **Status**: Active · Builds on D-157, D-158
- **Decision**: the charts are chosen by the question they answer, after the FT's Visual Vocabulary (deviation, correlation, ranking, distribution, change over time, magnitude, part-to-whole, spatial, flow). Change over time, magnitude and part-to-whole were covered; this adds `Waterfall` (flow: how a start becomes an end), `DivergingBar` (deviation around zero), `Histogram` (distribution, with quantiles), `Dumbbell` (before and after per item) and `markers` on `LineChart`, `ColumnChart` and `StatusStrip` (what happened at a point, next to it). Their arithmetic is in `charts/model.ts`: `dashboardWaterfall`, `dashboardWaterfallFloor`, `dashboardHistogram`, `dashboardQuantile`, `dashboardNiceStep`, `dashboardExtent`.
- **Choices**:
  - The waterfall cuts its scale when the changes are small next to the totals (they move less than 40% of the top): the scale starts at a round value under the lowest level, the totals carry a dither band at their foot, and a note says `Scale from €42k: the totals are cut.` From zero, a €3k change next to €50k totals is a sliver; `zero` forces zero.
  - Rise and fall are told by pattern (scan lines, checker) and by a sign; the tone (success, danger) follows `better`, so a cost going up is bad news without changing its pattern.
  - Round steps go to the nearest of 1, 2 or 5 on a log scale (`dashboardNiceStep`), not up: 20 bins asked of 600 ms gave 12 before.
  - Differences are rounded off float noise (`9.8 − 5.1` wrote `4.700000000000001`).
  - Markers: on the strip the flag stops at the cells so it hides no state; on the plots a dotted rule runs down the point. The key is real text, so it is read in order by assistive technology.
- **Not done, considered**: slope and bump charts (ranking: the dumbbell answers before and after, a bump chart needs many periods), a quadrant scatter (correlation), a treemap and a Sankey (part-to-whole nested, flow between stages): each is worth a page, none was needed by a block yet.
- **Verified**: every new chart and the markers in the gallery at 800 px (pointer and real key presses on the column chart), `src/charts/charts.test.ts` (31 tests), the gallery's tests.
- **Applied in**: `packages/ui/src/charts/{waterfall,dumbbell,diverging-bar,histogram,markers,line-chart,column-chart,status-strip,model}.ts(x)`, `packages/ui/src/charts/charts.test.ts`, `packages/ui/src/parts-charts.{ts,css}`, `packages/ui/README.md`, `apps/ui-gallery/src/entries/charts.ts`, `apps/ui-gallery/src/examples/{waterfall,dumbbell,diverging-bar,histogram,line-chart,column-chart,status-strip}/`.
