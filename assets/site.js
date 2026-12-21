/* ARETI Lab: φωτεινό ή σκοτεινό θέμα, μενού για κινητά και email προστατευμένο από bots.
   Η επιλογή θέματος μένει μόνο στον browser του επισκέπτη (localStorage), δεν στέλνεται πουθενά. */
(function () {
  var root = document.documentElement, key = 'theme', saved = null;
  try { saved = localStorage.getItem(key); } catch (e) {}
  if (saved === 'dark') root.setAttribute('data-theme', 'dark');
  root.classList.add('js');

  function apply(theme) {
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    var buttons = document.querySelectorAll('[data-theme-set]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-theme-set') === theme));
    }
  }

  /* Το HTML έχει μόνο τα δύο μέρη της διεύθυνσης (data-u, data-d), χωρίς @ και χωρίς mailto,
     ώστε να μην τη βρίσκουν τα bots που μαζεύουν email. Η διεύθυνση συντίθεται εδώ. */
  function mail() {
    var links = document.querySelectorAll('a[data-u][data-d]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var address = link.getAttribute('data-u') + '\u0040' + link.getAttribute('data-d');
      link.href = 'mailto:' + address;
      (link.querySelector('.addr') || link).textContent = address;
    }
  }

  /* Μενού για κινητά: το κουμπί ανοίγει και κλείνει το μενού. Κλείνει και με Esc,
     με επιλογή συνδέσμου ή με πάτημα έξω από την κεφαλίδα. */
  function menu() {
    var header = document.querySelector('header.top'), button = document.querySelector('.menu-btn');
    if (!header || !button) return;
    function set(open) {
      header.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
    }
    button.addEventListener('click', function () { set(!header.classList.contains('open')); });
    header.addEventListener('click', function (event) { if (event.target.closest('.menu a')) set(false); });
    document.addEventListener('click', function (event) { if (!header.contains(event.target)) set(false); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('open')) { set(false); button.focus(); }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    mail();
    menu();
    var group = document.querySelector('.theme');
    if (!group) return;
    group.hidden = false;
    apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    group.addEventListener('click', function (event) {
      var button = event.target.closest('[data-theme-set]');
      if (!button) return;
      var theme = button.getAttribute('data-theme-set');
      apply(theme);
      try { localStorage.setItem(key, theme); } catch (e) {}
    });
  });
})();
