const form = document.querySelector("#ticket-form");
const fields = document.querySelectorAll("#ticket-form input, #ticket-form textarea");
const erfolgsBox = document.getElementById('erfolgsBox');
const meldung = document.getElementById('ErfolgsMeldung');
const tbody = document.getElementById('ticket-liste');
const btn = document.getElementById('theme-toggle');
const body = document.body;
let timerid;

// 1. Hilfsfunktion zum Erstellen einer Tabellenzeile
function zeileInTabelleEinfuegen(ticket) {
  const zeile = document.createElement('tr');
  [ticket.ort, ticket.raum, ticket.problem, ticket.status].forEach(text => {
    const zelle = document.createElement('td');
    zelle.textContent = text;
    zeile.appendChild(zelle);
  });
  tbody.appendChild(zeile);
}

// 2. Gespeicherte Tickets beim Start laden und in die Tabelle schreiben
let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
tickets.forEach(ticket => {
  zeileInTabelleEinfuegen(ticket);
});

fields.forEach(feld => {
  feld.addEventListener('input', () => {
    feld.setCustomValidity('');
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  for (let feld of fields) {
    if (feld.value.trim() === '') {
      feld.setCustomValidity('Geben Sie eine Eingabe an!');
      feld.reportValidity();
      return;
    }
  }

  // 3. Ticket-Objekt aus den Werten erstellen (VOR form.reset!)
  const neuesTicket = {
    ort: document.getElementById('ort').value.trim(),
    raum: document.getElementById('room').value.trim(),
    problem: document.getElementById('problem').value.trim(),
    status: 'Offen'
  };

  // 4. In Tabelle anzeigen und im localStorage speichern
  zeileInTabelleEinfuegen(neuesTicket);
  tickets.push(neuesTicket);
  localStorage.setItem("tickets", JSON.stringify(tickets)); // Ohne .clear()!

  // 5. Formular leeren und Erfolgsmeldung anzeigen
  form.reset();
  meldung.textContent = "Vielen Dank! Deine Störung wurde erfolgreich gemeldet.\nOrt: " + 
    neuesTicket['ort'] + 
    "\nRaum: " + 
    neuesTicket['raum'] + 
    "\nProblem: " + 
    neuesTicket['problem'];
  erfolgsBox.style.display = "block";

  clearTimeout(timerid);
  timerid = setTimeout(() => {
    erfolgsBox.style.display = "none";
  }, 5000);
});

// Dark-Mode Steuerung
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
}

btn.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});
