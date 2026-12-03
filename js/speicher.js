// Baustein: Speicher
// Liest und schreibt die Tickets im localStorage des Browsers.
window.Stoerung = window.Stoerung || {};

Stoerung.speicher = {
  schluessel: 'tickets',

  laden() {
    try {
      return JSON.parse(localStorage.getItem(this.schluessel)) || [];
    } catch (fehler) {
      return [];
    }
  },

  speichern(tickets) {
    localStorage.setItem(this.schluessel, JSON.stringify(tickets));
  }
};
