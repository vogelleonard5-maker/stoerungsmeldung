// Start: verbindet die Bausteine. Wird als letzte Datei geladen.
// Neuer Baustein = eigene Datei in js/ + eine Zeile hier.
window.Stoerung = window.Stoerung || {};

const tickets = Stoerung.speicher.laden();

Stoerung.tabelle.kopfAufbauen();
tickets.forEach(ticket => Stoerung.tabelle.zeileEinfuegen(ticket));

Stoerung.formular.starten(ticket => {
  tickets.push(ticket);
  Stoerung.speicher.speichern(tickets);
  Stoerung.tabelle.zeileEinfuegen(ticket);
  // GEÄNDERT (aus GitHub, Commit 143f52a/f2812a7): Meldung zeigt das Ticket an und bleibt 10 Sekunden
  Stoerung.meldung.zeigen(
    'Vielen Dank! Deine Störung wurde erfolgreich gemeldet.\n' +
    'Ort: ' + ticket.ort +
    '\nRaum: ' + ticket.raum +
    '\nProblem: ' + ticket.problem,
    10000
  );
});

Stoerung.theme.starten();
