# Prototypes

Twenty clickable HTML mocks of the Forgeron apps for the fictional workspace Atelier Moreau, plus the console home (`console-home.html`). Each file is self-contained (fonts inlined) and opens in a browser. They are the reference every tool and shell screen is built from (see [`../reframing.md`](../reframing.md)).

## Charter

[`src/BRIEF.md`](src/BRIEF.md) holds the rules the mocks were drawn by: design language, frame, shared fictional world, quality bar. Read it before building from a mock or extending one.

## Sources and build

- `src/<name>.src.html`: one source per page. Placeholders (`/*FONTS*/`, `/*BASE*/`, `/*BASEJS*/`) are filled by the build.
- `src/base.css`, `src/base.js`, `src/icons.json`, `src/anvil.json`: shared parts.
- `src/build.py`: assembles the sources into `docs/prototypes/<name>.html` (`console.src.html` becomes `console-home.html`). Fonts come from `packages/ui/tokens/fonts/`.

```sh
python3 -I docs/prototypes/src/build.py            # every page
python3 -I docs/prototypes/src/build.py helpdesk   # one page
```

The committed HTML is formatted by oxfmt, the sources are not (`src/` is in the formatter ignore list). After a rebuild, run `bun run format` to bring the output back to the committed formatting (18 of the 20 pages then match byte for byte; `expenses.html` and `tasks.html` differ by a few reflowed lines, which come from the formatter version, not from the sources).
