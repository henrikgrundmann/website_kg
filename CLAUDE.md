@AGENTS.md
@README.md

## Hinweise für Claude

- Die Website ist auf Deutsch. Mit der Besitzerin Deutsch sprechen und technische Begriffe erklären.
- Inhalte gehören in `src/content/`, nicht in die `.astro`-Dateien. Das Menü entsteht aus der Zahl `menue` der Seiten.
- Keine Fakten über sie, ihre Bienen oder ihre Werke erfinden. Fehlt etwas, nachfragen oder Lorem ipsum stehen lassen.
- Interne Links in `.astro`-Dateien immer mit `link()` aus `src/lib/inhalte.ts`, sonst brechen sie auf GitHub Pages.
- Vor jedem Commit `npm run build` ausführen. Kleine Commits, Branch `master`.
- `suchmaschinen` in `src/website.config.ts` bleibt `false`, bis die Platzhalter ersetzt sind.
