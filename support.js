
const tbody = document.getElementById('ticket-liste');

// Tickets aus dem Arbeitsspeicher laden
const tickets = window.tickets || [];

// Hilfsfunktion zum Erstellen einer Tabellenzeile
function zeileInTabelleEinfuegen(ticket) {
  const zeile = document.createElement('tr');

  [ticket.ort, ticket.raum, ticket.problem, ticket.status].forEach(text => {
    const zelle = document.createElement('td');
    zelle.textContent = text;
    zeile.appendChild(zelle);
  });

  tbody.appendChild(zeile);
}

// Tickets anzeigen
tickets.forEach(ticket => {
  zeileInTabelleEinfuegen(ticket);
});

// Dark Mode
const btn = document.getElementById('theme-toggle');

btn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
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