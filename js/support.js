// NEU (1.5): Baustein Ticket-Übersicht (Idee aus GitHub-Commit f2812a7)
// Start für support.html: zeigt alle gespeicherten Tickets an. Wird als letzte Datei geladen.
// Nutzt dieselben Bausteine wie die Meldeseite (felder, speicher, tabelle, theme).
window.Stoerung = window.Stoerung || {};

const tickets = Stoerung.speicher.laden();

Stoerung.tabelle.kopfAufbauen();
tickets.forEach(ticket => Stoerung.tabelle.zeileEinfuegen(ticket));

Stoerung.theme.starten();
