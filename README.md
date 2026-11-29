# NÖPBV – noepbv.github.io

Offizielle Informations- und Mitwirkungsplattform des **Niederösterreichischen Pool Billard Verbands (NÖPBV)**, gehostet via GitHub Pages unter [https://noepbv.github.io/](https://noepbv.github.io/).

## NÖPBV Jugendreferat (Aufgaben & Mitwirkung)

Das Jugendreferat des NÖPBV stellt hier seine Aufgaben und Mitwirkungsmöglichkeiten strukturiert und transparent dar:

### Dreistufige Navigationsstruktur
1. **Stufe 1 – Übersicht der Aufgabenbereiche:** [`docs/index.md`](file:///home/johannes/Projects/NOEPBV/noepbv.github.io/docs/index.md) (`/jugendreferat/`)
2. **Stufe 2 – Übersicht der Aufgaben im jeweiligen Bereich:** z. B. [`docs/ausstattung-bekleidung/index.md`](file:///home/johannes/Projects/NOEPBV/noepbv.github.io/docs/ausstattung-bekleidung/index.md) (`/jugendreferat/ausstattung-bekleidung`)
3. **Stufe 3 – Detailansicht der konkreten Aufgabe:** z. B. [`docs/ausstattung-bekleidung/trikots-trainingsjacken.md`](file:///home/johannes/Projects/NOEPBV/noepbv.github.io/docs/ausstattung-bekleidung/trikots-trainingsjacken.md) (`/jugendreferat/ausstattung-bekleidung/trikots-trainingsjacken`)

### Weitere Bereiche & Aufgaben ergänzen
Um einen neuen Aufgabenbereich anzulegen:
1. Einen neuen Ordner in `docs/` erstellen (z. B. `docs/events-turniere/`).
2. Eine `_category_.json` sowie eine `index.md` (Stufe 2) im Ordner anlegen.
3. Die einzelnen Arbeitspakete als Markdown-Dateien (Stufe 3) hinzufügen.
4. Den Bereich in `sidebars.ts` und in der Hauptübersicht `docs/index.md` verlinken.

---

## Entwicklung

### Voraussetzungen
- Node.js (>= 20)
- npm

### Installation
```bash
npm install
```

### Lokaler Entwicklungsserver
```bash
npm run start
```

### Build & Prüfung
```bash
npm run build
npm run typecheck
```
