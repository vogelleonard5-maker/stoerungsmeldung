const form = document.querySelector("#ticket-form");
const fields = document.querySelectorAll("#ticket-form input, #ticket-form textarea");
const erfolgsBox = document.getElementById("erfolgsBox");
const meldung = document.getElementById("ErfolgsMeldung");
const btn = document.getElementById("theme-toggle");
const body = document.body;

let timerid;

// Dark Mode beim Start laden
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
}

// Eingaben überprüfen
fields.forEach(feld => {
  feld.addEventListener("input", () => {
    feld.setCustomValidity("");
  });
});

// Formular absenden
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Leere Eingaben überprüfen
  for (let feld of fields) {
    if (feld.value.trim() === "") {
      feld.setCustomValidity("Geben Sie eine Eingabe an!");
      feld.reportValidity();
      return;
    }
  }

  // Neues Ticket erstellen
  const neuesTicket = {
    ort: document.getElementById("ort").value.trim(),
    raum: document.getElementById("room").value.trim(),
    problem: document.getElementById("problem").value.trim(),
    status: "Offen"
  };

  // Vorhandene Tickets aus sessionStorage laden
  let tickets = JSON.parse(sessionStorage.getItem("tickets")) || [];

  // Neues Ticket hinzufügen
  tickets.push(neuesTicket);

  // Tickets speichern
  sessionStorage.setItem("tickets", JSON.stringify(tickets));

  // Formular zurücksetzen
  form.reset();

  // Erfolgsmeldung anzeigen
  meldung.textContent =
    "Vielen Dank! Deine Störung wurde erfolgreich gemeldet.\n" +
    "Ort: " + neuesTicket.ort +
    "\nRaum: " + neuesTicket.raum +
    "\nProblem: " + neuesTicket.problem;

  erfolgsBox.style.display = "block";

  clearTimeout(timerid);

  timerid = setTimeout(() => {
    erfolgsBox.style.display = "none";
  }, 5000);
});

// Dark Mode umschalten
btn.addEventListener("click", () => {
  body.classList.toggle("dark");

  const isDark = body.classList.contains("dark");

  localStorage.setItem("theme", isDark ? "dark" : "light");
});