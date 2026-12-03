// Baustein: Formular
// Prüft die Eingaben und meldet ein fertiges Ticket an "beiNeuemTicket".
window.Stoerung = window.Stoerung || {};

Stoerung.formular = {
  starten(beiNeuemTicket) {
    const form = document.getElementById('ticket-form');
    const eingaben = Stoerung.felder.map(feld => document.getElementById(feld.id));

    eingaben.forEach(eingabe => {
      eingabe.addEventListener('input', () => eingabe.setCustomValidity(''));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      for (const eingabe of eingaben) {
        if (eingabe.value.trim() === '') {
          eingabe.setCustomValidity('Geben Sie eine Eingabe an!');
          eingabe.reportValidity();
          return;
        }
      }

      // Ticket aus der Feldliste bauen (VOR form.reset!)
      const ticket = { status: 'Offen' };
      Stoerung.felder.forEach((feld, i) => {
        ticket[feld.schluessel] = eingaben[i].value.trim();
      });

      beiNeuemTicket(ticket);
      form.reset();
    });
  }
};
