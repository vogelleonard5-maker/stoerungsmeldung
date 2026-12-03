// Baustein: Erfolgsmeldung
// Zeigt eine Meldung für ein paar Sekunden an.
window.Stoerung = window.Stoerung || {};

Stoerung.meldung = {
  timerid: null,

  zeigen(text, dauer = 3000) {
    const box = document.getElementById('erfolgsBox');
    document.getElementById('ErfolgsMeldung').textContent = text;
    box.style.display = 'block';

    clearTimeout(this.timerid);
    this.timerid = setTimeout(() => {
      box.style.display = 'none';
    }, dauer);
  }
};
