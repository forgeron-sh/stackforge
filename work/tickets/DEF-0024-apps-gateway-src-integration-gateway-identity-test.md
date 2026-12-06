+++
id = "DEF-0024"
type = "DEF"
title = "The gateway identity test counts no seat on `main` since 2026-12-01"
status = "done"
priority = "high"
source = "bun run check on main, 2026-12-05"
closed_by = "#250"
+++

## What

`apps/gateway/src/integration/gateway-identity.test.ts` "signs in, calls the console API…": `countSeats("acme")` is 0, expected 1, on `main` too since 2026-12-01: the test counted seats with the machine's clock, the gateway records them with the test's fixed clock (2026-11).
