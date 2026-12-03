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
| `index.html` | Meldeseite: Formular und Tickettabelle |
| `support.html` | Ticket-Übersicht: alle gespeicherten Tickets |
| `style.css` | Grund-Aussehen, inklusive Dark Mode |
| `responsive.css` | Anpassungen für Handy, Tablet und Desktop (immer NACH `style.css` laden) |
| `js/felder.js` | Welche Angaben ein Ticket hat (an einer Stelle) |
| `js/speicher.js` | Tickets im `localStorage` lesen und schreiben |
| `js/tabelle.js` | Tabellenkopf und Zeilen bauen |
| `js/meldung.js` | Erfolgsmeldung anzeigen |
| `js/formular.js` | Eingaben prüfen, Ticket bauen |
| `js/theme.js` | Dark Mode umschalten und merken |
| `js/app.js` | Start der Meldeseite (immer zuletzt laden) |
| `js/support.js` | Start der Ticket-Übersicht (immer zuletzt laden) |

Neue Funktion = neuer Baustein in `js/` plus eine Zeile in `app.js` bzw. `support.js` und ein `script`-Tag in der HTML-Datei.

## Starten

`index.html` im Browser öffnen. Ein Server ist nicht nötig.

## Arbeitsweise

Wir arbeiten **Version für Version**:

1. Jede Änderung ist **modular** und lässt sich in den bestehenden, fertigen Code einfügen (kein Sonder- oder Einzelcode).
2. Bei jeder Bearbeitung wird der **komplette Code jeder geänderten Datei** gezeigt. Änderungen werden deutlich markiert, z. B. mit `// NEU`, `/* GEÄNDERT */` oder `<!-- NEU -->`.
3. Nach getaner Arbeit gibt es eine **neue Versionsnummer** (Git-Tag, z. B. `v1.2`), mit der weitergearbeitet wird.

## Versionen

- **v1.1**: Dark-Mode-CSS nach `style.css` verschoben, Link auf `style.css` korrigiert, Eingabefelder im Dark Mode dunkel.
- **v1.2**: `app.js` in Bausteine unter `js/` aufgeteilt.
- **v1.3**: Runder Dark-Mode-Schalter oben rechts (Commit f3a3448) übernommen.
- **v1.4**: `responsive.css`: Karten statt Tabelle auf dem Handy, Formular und Tabelle nebeneinander ab 900 px, Touch-Ziele mindestens 44 px.
- **v1.5**: Ticket-Übersicht `support.html` und Erfolgsmeldung mit Ticketdaten (Commits 143f52a, f2812a7) in die Bausteine eingebaut. Tickets bleiben im `localStorage`, damit die Übersicht sie findet.

Geplant: 1.6 Ticket-ID, Zeitstempel, Status ändern und Löschen.
