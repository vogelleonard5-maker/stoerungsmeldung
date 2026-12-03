#hallo
Irgendwas
hier ist julian
sdf
# Störungsmeldung

Eine einfache Website, mit der man Störungsmeldungen (z. B. WLAN-Störungen) erfassen kann.
Die Seite läuft komplett im Browser: Meldungen werden im `localStorage` gespeichert, ein Dark Mode ist eingebaut.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Aufbau der Seite (Formular und Tabelle) |
| `style.css` | Aussehen, inklusive Dark Mode |
| `app.js` | Logik: Meldungen speichern, anzeigen, Theme umschalten |

## Starten

`index.html` im Browser öffnen. Ein Server ist nicht nötig.

## Arbeitsweise

Wir arbeiten **Version für Version**:

1. Jede Änderung ist **modular** und lässt sich in den bestehenden, fertigen Code einfügen (kein Sonder- oder Einzelcode).
2. Bei jeder Bearbeitung wird der **komplette Code jeder geänderten Datei** gezeigt. Änderungen werden deutlich markiert, z. B. mit `// NEU`, `/* GEÄNDERT */` oder `<!-- NEU -->`.
3. Nach getaner Arbeit gibt es eine **neue Versionsnummer** (Git-Tag, z. B. `v1.2`), mit der weitergearbeitet wird.

## Versionen

- **v1.1**: Dark-Mode-CSS nach `style.css` verschoben, Link auf `style.css` korrigiert, Eingabefelder im Dark Mode dunkel.

Geplant: 1.2 `app.js` in Bausteine aufteilen, 1.3 Ticket-ID, Zeitstempel, Status ändern und Löschen.
