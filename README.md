# Website: Bienen, Ton & Farbe

Website über Imkerei, Töpferei und Malerei, gebaut mit [Astro](https://astro.build).
**Alle Texte und Bilder sind im Moment Platzhalter.**

## Was steht wo?

| Was | Datei |
|---|---|
| Name der Website, E-Mail | `src/website.config.ts` |
| Startseite | `src/content/seiten/startseite/index.md` |
| Über mich | `src/content/seiten/ueber-mich/index.md` |
| Töpferei | `src/content/seiten/toepferei/index.md` |
| Malerei | `src/content/seiten/malerei/index.md` |
| Blogbeiträge | `src/content/blog/<name-des-beitrags>/index.md` |
| Farben und Schriften | oben in `src/styles/global.css` |

Zwischen den beiden `---` stehen Titel, Datum und Bilder, darunter der Text.

## Bilder ersetzen

Die Bilder liegen im selben Ordner wie der Text. Am einfachsten: das neue Foto gleich nennen
wie den Platzhalter (z. B. `foto.jpg`) und diesen überschreiben. Danach die Bildbeschreibung im Text anpassen.
Die Website verkleinert die Bilder selbst.

Achtung: Das Originalfoto liegt im GitHub-Projekt, bei einem öffentlichen Projekt also für alle sichtbar.
Handyfotos enthalten oft den Aufnahmeort; diesen vorher entfernen.

## Neuer Blogbeitrag

1. Den Ordner `src/content/blog/_vorlage` kopieren und umbenennen, z. B. `honigernte-im-juli`.
2. Ein Bild als `titelbild.jpg` hineinlegen und `index.md` ausfüllen.
3. Die Zeile `entwurf: true` löschen, wenn der Beitrag erscheinen soll.

## Neues Werk in Töpferei oder Malerei

Das Foto in den Ordner legen und in der `index.md` unter `galerie:` einen Eintrag ergänzen:

```yaml
  - bild: ./schale-blau.jpg
    titel: Blaue Schale
    details: Steinzeug, 2026
```

## Auf dem eigenen Computer ansehen

[Node.js](https://nodejs.org) installieren (Version 22.23.4 oder neuer), dann in diesem Ordner:

```
npm install
npm run dev
```

Die Vorschau läuft unter http://localhost:4321 und zeigt Änderungen sofort an.
