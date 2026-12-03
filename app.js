
const form = document.querySelector("#ticket-form");
const fields = document.querySelectorAll("#ticket-form input, #ticket-form textarea");
const erfolgsBox = document.getElementById('erfolgsBox');
const meldung = document.getElementById('ErfolgsMeldung');
const tbody = document.getElementById('ticket-liste');
const btn = document.getElementById('theme-toggle');
const body = document.body;

let timerid;
let tickets = [];

// Tabellenzeile erstellen
function zeileInTabelleEinfuegen(ticket) {
  const zeile = document.createElement('tr');

  [ticket.ort, ticket.raum, ticket.problem, ticket.status].forEach(text => {
    const zelle = document.createElement('td');
    zelle.textContent = text;
    zeile.appendChild(zelle);
  });

  tbody.appendChild(zeile);
}

// Eingaben überprüfen
fields.forEach(feld => {
  feld.addEventListener('input', () => {
    feld.setCustomValidity('');
  });
});

// Formular absenden
form.addEventListener("submit", (event) => {
  event.preventDefault();

  for (let feld of fields) {
    if (feld.value.trim() === '') {
      feld.setCustomValidity('Geben Sie eine Eingabe an!');
      feld.reportValidity();
      return;
    }
  }

  // Ticket erstellen
  const neuesTicket = {
    ort: document.getElementById('ort').value.trim(),
    raum: document.getElementById('room').value.trim(),
    problem: document.getElementById('problem').value.trim(),
    status: 'Offen'
  };

  // Ticket zur Tabelle hinzufügen
  tickets.push(neuesTicket);
  zeileInTabelleEinfuegen(neuesTicket);

  // Formular zurücksetzen
  form.reset();
<<<<<<< HEAD
  meldung.textContent = "Vielen Dank! Deine Störung wurde erfolgreich gemeldet.\nOrt: " + 
    neuesTicket['ort'] + 
    "\nRaum: " + 
    neuesTicket['raum'] + 
    "\nProblem: " + 
    neuesTicket['problem'];
=======

  // Erfolgsmeldung
  meldung.textContent =
    "Vielen Dank! Deine Störung wurde erfolgreich gemeldet.\n" +
    "Ort: " + neuesTicket.ort +
    "\nRaum: " + neuesTicket.raum +
    "\nProblem: " + neuesTicket.problem;

>>>>>>> origin/main
  erfolgsBox.style.display = "block";

  clearTimeout(timerid);

  timerid = setTimeout(() => {
    erfolgsBox.style.display = "none";
<<<<<<< HEAD
  }, 5000);
=======
  }, 10000);
>>>>>>> origin/main
});

// Dark Mode
btn.addEventListener('click', () => {
  body.classList.toggle('dark');
});