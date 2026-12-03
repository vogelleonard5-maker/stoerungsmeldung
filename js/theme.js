// Baustein: Dark Mode
// Schaltet die Klasse "dark" am body um und merkt sich die Wahl.
window.Stoerung = window.Stoerung || {};

Stoerung.theme = {
  starten() {
    const body = document.body;
    if (localStorage.getItem('theme') === 'dark') {
      body.classList.add('dark');
    }

    document.getElementById('theme-toggle').addEventListener('click', () => {
      body.classList.toggle('dark');
      localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
    });
  }
};
