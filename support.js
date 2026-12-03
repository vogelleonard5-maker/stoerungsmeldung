const tbody = document.getElementById("ticket-liste");
const btn = document.getElementById("theme-toggle");
const body = document.body;

// Gespeicherte Tickets laden
const tickets = JSON.parse(sessionStorage.getItem("tickets")) || [];

// Tabellenzeile erstellen
function zeileInTabelleEinfuegen(ticket) {
  const zeile = document.createElement("tr");

  [ticket.ort, ticket.raum, ticket.problem, ticket.status].forEach(text => {
    const zelle = document.createElement("td");

    zelle.textContent = text;

    zeile.appendChild(zelle);
  });

  tbody.appendChild(zeile);
}

// Alle Tickets anzeigen
tickets.forEach(ticket => {
  zeileInTabelleEinfuegen(ticket);
});

// Dark Mode beim Start laden
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
}

// Dark Mode umschalten
btn.addEventListener("click", () => {
  body.classList.toggle("dark");

  const isDark = body.classList.contains("dark");

  localStorage.setItem("theme", isDark ? "dark" : "light");
});