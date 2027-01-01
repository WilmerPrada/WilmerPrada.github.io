(function () {
  var titles = {
    en: document.documentElement.dataset.titleEn || 'Wilmer Prada — Python Developer | Backend & Full Stack',
    es: document.documentElement.dataset.titleEs || 'Wilmer Prada — Desarrollador Python | Backend y Full Stack'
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

/* Animaciones elegantes: no interfieren con el cambio de idioma ES/EN */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var targets = document.querySelectorAll('.section-kicker, .section-title, #about .col-lg-5, #about .col-lg-7 > p, .stat, .skill-card, .skill-card h3, .skill-card p, .project-card, .project-card h3, .project-card p, .contact-section h2, .contact-copy, .contact-section .d-flex');
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    document.documentElement.classList.add('js-reveal');
    targets.forEach(function (el, index) {
      el.classList.add('reveal');
      if (el.matches('.section-kicker, .section-title, .contact-section h2')) {
        el.classList.add('reveal-left');
      } else if (el.matches('#about .col-lg-5')) {
        el.classList.add('reveal-right');
      }
      el.style.transitionDelay = ((index % 4) * 90) + 'ms';
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('is-visible');
        observer.unobserve(el);
        window.setTimeout(function () { el.style.transitionDelay = '0ms'; }, 1300);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    targets.forEach(function (el) { observer.observe(el); });
  }
  if (!finePointer || reduced) return;
  document.querySelectorAll('.skill-card, .project-card').forEach(function (card) {
    card.addEventListener('pointermove', function (event) {
      var rect = card.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-y', (x * 6).toFixed(2) + 'deg');
      card.style.setProperty('--tilt-x', (-y * 6).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', function () {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
  var hero = document.querySelector('.hero');
  var portrait = document.querySelector('.portrait-wrap');
  if (hero && portrait) {
    hero.addEventListener('pointermove', function (event) {
      var rect = hero.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      portrait.style.setProperty('--px', (x * 14).toFixed(1) + 'px');
      portrait.style.setProperty('--py', (y * 10).toFixed(1) + 'px');
    });
    hero.addEventListener('pointerleave', function () {
      portrait.style.setProperty('--px', '0px');
      portrait.style.setProperty('--py', '0px');
    });
  }
})();
