(function () {
  var titles = {
    en: 'Wilmer Prada — Python Developer | Backend & Full Stack',
    es: 'Wilmer Prada — Desarrollador Python | Backend y Full Stack'
  };
  function setLanguage(lang) {
    if (lang !== 'es') lang = 'en';
    document.documentElement.lang = lang;
    document.title = titles[lang];
    document.querySelectorAll('[data-en][data-es]').forEach(function (el) {
      el.textContent = el.dataset[lang];
    });
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      var active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    try { localStorage.setItem('portfolio-language', lang); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () { setLanguage(btn.dataset.lang); });
  });
  var saved = null;
  try { saved = localStorage.getItem('portfolio-language'); } catch (e) {}
  setLanguage(saved || 'en');
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  document.querySelectorAll('#menu .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      var menu = document.getElementById('menu');
      if (menu && menu.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
})();
