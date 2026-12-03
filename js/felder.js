// Baustein: Felder
// Hier steht an EINER Stelle, welche Angaben ein Ticket hat.
// Neues Feld = neue Zeile hier + passendes Eingabefeld in index.html.
window.Stoerung = window.Stoerung || {};

Stoerung.felder = [
  // schluessel = Name im gespeicherten Ticket, id = id des Eingabefelds, titel = Spaltenüberschrift
  { schluessel: 'ort',     id: 'ort',     titel: 'Ort' },
  { schluessel: 'raum',    id: 'room',    titel: 'Raum' },
  { schluessel: 'problem', id: 'problem', titel: 'Problem' }
];

// Spalten, die nicht aus dem Formular kommen, sondern vom Programm gesetzt werden
Stoerung.zusatzSpalten = [
  { schluessel: 'status', titel: 'Status' }
];
