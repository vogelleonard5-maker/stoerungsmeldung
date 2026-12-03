// Baustein: Tabelle
// Baut Kopfzeile und Zeilen aus der Feldliste (felder.js).
window.Stoerung = window.Stoerung || {};

Stoerung.tabelle = {
  spalten() {
    return Stoerung.felder.concat(Stoerung.zusatzSpalten);
  },

  kopfAufbauen() {
    const kopf = document.getElementById('ticket-kopf');
    kopf.innerHTML = '';
    this.spalten().forEach(spalte => {
      const th = document.createElement('th');
      th.textContent = spalte.titel;
      kopf.appendChild(th);
    });
  },

  zeileEinfuegen(ticket) {
    const zeile = document.createElement('tr');
    this.spalten().forEach(spalte => {
      const zelle = document.createElement('td');
      zelle.textContent = ticket[spalte.schluessel] ?? '';
      zelle.dataset.label = spalte.titel; // NEU (1.4): Spaltenname für die Kartenansicht auf dem Handy
      zeile.appendChild(zelle);
    });
    document.getElementById('ticket-liste').appendChild(zeile);
  }
};
