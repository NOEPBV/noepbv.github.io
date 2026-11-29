# Aufgaben & Roadmap – NÖPBV noepbv.github.io

Dieses Dokument dient der Verfolgung offener und abgeschlossener Tasks für den Aufbau der NÖPBV-Website und des Bereichs **Jugendreferat (Aufgaben & Mitwirkung)**.

---

## Abgeschlossene Tasks (Erledigt ✅)

- [x] **Docusaurus-Grundgerüst aufgesetzt** (Node 22, TypeScript, Infima/Classic Preset)
- [x] **Dreistufige Navigationsstruktur für das Jugendreferat etabliert:**
  - Stufe 1: Übersicht Aufgabenbereiche (`/jugendreferat`)
  - Stufe 2: Übersicht Aufgaben im Bereich (`/jugendreferat/ausstattung-bekleidung`)
  - Stufe 3: Detailansicht konkrete Aufgabe (`/jugendreferat/ausstattung-bekleidung/trikots-trainingsjacken`)
- [x] **Arbeitspaket 1 vollständig eingepflegt:** *Organisation von NÖPBV-Trikots & Trainingsjacken (Jugend Grands Prix)* gemäß allen Stil- und Inhaltsregeln
- [x] **Git Repository initialisiert & mit GitHub verknüpft** (`git@github.com:NOEPBV/noepbv.github.io.git`, Branch `main`)
- [x] **CI/CD Workflow für GitHub Pages eingerichtet** (`.github/workflows/deploy.yml`)
- [x] **Theme Option A (NÖ Blau & Gold) implementiert:**
  - NÖ-Blau als Verbands-Primärfarbe (`#004b87`)
  - Landes-Gold als Akzentfarbe für Badges und Buttons (`#f5a623`)
  - Echtes NÖPBV-Logo (SVG mit Billard-8-Ball & Cues) als Logo und Favicon
  - Hero-Banner auf der Startseite mit NÖ-Verlaufsdesign

---

## Offene & Geplante Tasks (Backlog 📋)

### Bereich: Design & Veredelung
- [ ] **Offizielles NÖPBV-Verbandslogo als Datei ergänzen:** Falls ein bestehendes offizielles Verbandslogo (Grafik/PNG/SVG) vorliegt, dieses in `static/img/` austauschen.
- [ ] **Social Media Cards anpassen:** Banner für Link-Vorschauen (`img/docusaurus-social-card.jpg`) im NÖPBV-Design hinterlegen.

### Bereich: Jugendreferat – Weitere Aufgabenbereiche & Pakete
- [ ] **Bereich 2 anlegen (z. B. Kadertraining & Lehrgänge):**
  - Stufe 2 Übersichtsseite anlegen
  - Pakete erfassen (z. B. Hallenreservierung, Trainerabstimmung, Teilnehmerkoordination)
- [ ] **Bereich 3 anlegen (z. B. Landesmeisterschaften & Events):**
  - Pakete erfassen (z. B. Turnierleitung Jugend-LM, Siegerehrung, Pokale & Medaillen)
- [ ] **Bereich 4 anlegen (z. B. Social Media & Berichterstattung):**
  - Pakete erfassen (z. B. Berichte nach Grands Prix, Fotos, Website-News)

### Bereich: Verband & Organisation
- [ ] **Google Sheet Schnittstelle klären:** Status- und Verantwortlichen-Tracking für 2027 dokumentieren bzw. anbinden.
- [ ] **Kontaktformular / Mailto-Verlinkungen prüfen:** Sicherstellen, dass Anfragen direkt an die richtige Adresse (`jugend@noepbv.at`) gehen.
