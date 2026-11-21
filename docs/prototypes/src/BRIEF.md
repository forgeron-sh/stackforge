# Brief for the prototype agents

You extend a set of clickable HTML prototypes of **Forgeron**: a platform where a company (here the fictional workspace **Atelier Moreau**) deploys its own internal apps on Cloudflare. The console (`console-home.html`) launches apps; each app is a standalone page that looks and behaves like a real production tool, redrawn in the Forgeron design language.

## Files and build

- Sources: `docs/prototypes/src/` (this folder). One page = one `<name>.src.html`.
- Shared, **read-only for you**: `base.css` (tokens, reset, buttons, seg, chips, avatars, logo tiles, popovers, the app frame: `.app .side .side-head .ws .searchbox .nav .nav-sec .nav-h .it .side-foot .mainwrap .panel .foot .head .crumb .body`), `base.js` (`ICONS`, `px(name)` → inline pixel SVG, `I(name)` → span with icon, `fillIcons(...els)` replaces `%%I:name%%` in markup, `bayer`, `ditherCover(canvas, seed)`), `icons.json` (340 pixel icons; list names with `python3 -c "import json;print(' '.join(json.load(open('icons.json'))))"`), `build.py`.
- **Edit only the file(s) your task names.** Never edit another page, `base.css`, `base.js`, `icons.json` or `build.py`. Styles you need go in your own page's `<style>`.
- Placeholders a page must keep: `/*FONTS*/` and `/*BASE*/` at the top of `<style>`, `/*BASEJS*/` at the top of the `<script>`. Start a new app by copying the structure of `crm.src.html` or `tasks.src.html` (head, frame, ws menu, router), not their content.
- Build your page only: `python3 -I docs/prototypes/src/build.py <name>` (from the repository root) → writes `docs/prototypes/<name>.html`. The built files are committed as formatted by oxfmt; the formatter reflows a few lines, so a rebuild can show whitespace-only differences.
- Serve `docs/prototypes/` with any static server (for example `python3 -m http.server 5197 -d docs/prototypes`) and open `http://localhost:5197/<name>.html`. If you have the built-in browser tools, open **your own tab** (`tabs_create`, then `navigate`), set a 1440×860 viewport on that tab, check the console for errors and take screenshots; never close or drive other tabs; reset the viewport (`preset: "desktop"`) when done. Otherwise, at least extract the `<script>` and run `node --check` on it.

## Design language (non-negotiable)

- Sharp corners everywhere (no radius). Tokens only (`var(--bg)`, `--bg-raised`, `--bg-sunk`, `--line`, `--line-strong`, `--ink`, `--ink-muted`, `--ink-dim`, `--accent` ember orange, `--success`, `--warning`, `--danger`, `--info`). Dark by default; the light theme must work (the ws menu has "Switch theme").
- Fonts: Geist (UI text), Geist Mono (ids, numbers, dates, code), Forge Sans pixel font (`var(--font-pixel)`, uppercase) only for big titles.
- Buttons: mono capitals 11px (`.btn`, `.btn.primary` = orange with black text, `.btn.ghost`). One primary action per screen.
- Icons: only the pixel icons of `icons.json` (no emoji, no other icon set). Third-party brands as monogram tiles (`.logo`).
- Status: 6px square LEDs (`.led`) and chips with a 6px square (`.chip .sq`). Charts: pixels on or off, dithered/stepped bars (see `bars()` in `console.src.html`), never smooth gradients or blur.
- Empty areas: the hatch (`background-image:var(--hatch)`). Hover on cards: the corner brackets (see `.tk-hover` in base.css).
- Copy: short, scannable, English UI. No taglines, no counters in navigation chrome except unread badges. Minimal first.
- Frame: left sidebar, inset bordered panel with two square handles, 44px header with crumbs left and actions right, a 28px foot line ("Synced · <app> vX on Forgeron" linking to `console-home.html#/deployments/<app>`). Ws menu (top-left): "Back to the console" (`console-home.html#/home`) and links to sibling apps.

## Shared fictional world (stay consistent)

- People: CR Camille Roy (owner, Sales), HB Hugo Bernard (Engineering), LM Léa Martin (Engineering, Operations), NP Nadia Petit (Finance), TG Tom Garnier (Support / Lyon depot). Teams: Sales, Operations, Finance, Support, Engineering, Direction. Today is Tuesday 17 November 2026.
- Companies (CRM ids): lyon-logistique (Lyon Logistique, contacts Sophie Garnier, Marc Delorme), manutea, transalp, boulangeries-mercier, imprimerie-duval, cave-rhodanienne, sud-emballages, maison-peyrot, verrerie-du-jura, atelier-vasseur. Deal "Lyon depot 2027" €84,000 in Proposal.
- Links between apps (use them, they make the platform feel real): `crm.html#/companies/<id>`, `tasks.html#/issue/OPS-41`, `notes.html#/page/lyon`, `console-home.html#/integrations/stripe`, `console-home.html#/vault`, `console-home.html#/bridges/odoo`. Invoices waits for the Stripe integration (not connected yet). The Odoo bridge waits for an API key in the vault.
- All data is fictional. Never use real people's personal data.

## Quality bar

Interactive, not static: every visible control should do something plausible (open a menu, switch a view, edit a value, open a modal, filter, create a row in memory). State lives in memory (and `localStorage` only for view preferences, wrapped in try/catch). Keyboard: Escape closes overlays. Width: works at 1440 and degrades sanely at 375 (drawer sidebar under 860px is already in base.css; add a `.menu` button in the header like the other apps).

When the reference product is a real tool, reproduce its **structure, layout proportions and interactions** as faithfully as you can (look at real screenshots: the Mobbin MCP tools `mcp__mobbin__search_screens` / `search_flows` work, or the vendor's public site and docs), but **never its colours, logo, brand name or rounded look**: everything is redrawn in the Forgeron language and named for Atelier Moreau.

## Report

End with a short report in French: what you built (screens, interactions), what you could not verify, and anything another agent or the lead must know (for example a link you expect another page to provide).
