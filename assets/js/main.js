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

/* Cookie notice: technical storage only, no analytics or advertising */
(function () {
  var KEY = 'python-code-cookie-consent';
  var texts = {
    en: { title: 'Cookies & privacy', body: 'This website uses only technical storage to remember your language, theme and cookie choice. No analytics or advertising cookies.', accept: 'Accept', reject: 'Reject', more: 'Privacy & cookies' },
    es: { title: 'Cookies y privacidad', body: 'Esta web solo usa almacenamiento técnico para recordar tu idioma, tema y elección de cookies. Sin cookies de analítica ni publicidad.', accept: 'Aceptar', reject: 'Rechazar', more: 'Privacidad y cookies' }
  };
  var style = document.createElement('style');
  style.textContent = '#cookieNotice{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:3000;max-width:760px;margin:auto;background:#071a3d;color:#fff;border:1px solid rgba(147,197,253,.45);border-radius:20px;box-shadow:0 28px 70px rgba(7,26,61,.38);padding:1.1rem 1.25rem}#cookieNotice h2{font-size:1.15rem;margin:0 0 .45rem;color:#fff}#cookieNotice p{margin:0;color:#dbeafe;line-height:1.55}#cookieNotice .cookie-actions{display:flex;flex-wrap:wrap;gap:.7rem;margin-top:1rem}#cookieNotice button,#cookieNotice a{border-radius:999px;padding:.65rem 1.15rem;font-weight:800;text-decoration:none}#cookieAccept{background:#ffc928;color:#071a3d;border:0}#cookieReject{background:transparent;color:#fff;border:1.5px solid #fff}#cookieNotice a{color:#ffc928;border:1.5px solid rgba(255,201,40,.65)}@media(max-width:575.98px){#cookieNotice{left:.6rem;right:.6rem;bottom:.6rem}#cookieNotice button,#cookieNotice a{flex:1;text-align:center}}';
  document.head.appendChild(style);
  function lang() { return (document.documentElement.lang || 'en').indexOf('es') === 0 ? 'es' : 'en'; }
  function show() {
    if (document.getElementById('cookieNotice')) return;
    var t = texts[lang()];
    var box = document.createElement('section');
    box.id = 'cookieNotice';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', t.title);
    box.innerHTML = '<h2></h2><p></p><div class="cookie-actions"><button type="button" id="cookieAccept"></button><button type="button" id="cookieReject"></button><a href="/legal.html#cookies"></a></div>';
    box.querySelector('h2').textContent = t.title;
    box.querySelector('p').textContent = t.body;
    box.querySelector('#cookieAccept').textContent = t.accept;
    box.querySelector('#cookieReject').textContent = t.reject;
    box.querySelector('a').textContent = t.more;
    document.body.appendChild(box);
    function choose(value) { try { localStorage.setItem(KEY, value); } catch (e) {} box.remove(); }
    box.querySelector('#cookieAccept').addEventListener('click', function () { choose('accepted'); });
    box.querySelector('#cookieReject').addEventListener('click', function () { choose('rejected'); });
  }
  document.addEventListener('click', function (event) {
    var link = event.target.closest('[data-cookie-settings]');
    if (link) { event.preventDefault(); try { localStorage.removeItem(KEY); } catch (e) {} show(); }
    if (event.target.closest('[data-lang]')) {
      setTimeout(function () { var old = document.getElementById('cookieNotice'); if (old) { old.remove(); show(); } }, 0);
    }
  });
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved !== 'accepted' && saved !== 'rejected') show();
})();

/* Legal links: always clearly visible in the footer (light and dark) */
(function () {
  var style = document.createElement('style');
  style.textContent = [
    'footer .legal-footer-links{display:flex!important;flex-wrap:wrap;gap:.6rem;justify-content:center;width:100%;margin-top:.9rem;padding-top:1rem;border-top:1px solid rgba(100,140,200,.35)}',
    'footer .legal-footer-links a{display:inline-block;padding:.55rem 1.1rem;border-radius:999px;border:2px solid #075fe0;background:#eaf2ff;color:#063a8a!important;font-weight:800;font-size:1rem;text-decoration:underline;text-underline-offset:3px}',
    'footer .legal-footer-links a:hover,footer .legal-footer-links a:focus{background:#075fe0;color:#fff!important}',
    'html[data-theme="dark"] footer .legal-footer-links a{background:#0a2452;border-color:#ffc928;color:#ffc928!important}',
    'html[data-theme="dark"] footer .legal-footer-links a:hover,html[data-theme="dark"] footer .legal-footer-links a:focus{background:#ffc928;color:#071a3d!important}'
  ].join('');
  document.head.appendChild(style);
  var footer = document.querySelector('footer');
  if (footer && !footer.querySelector('.legal-footer-links')) {
    var nav = document.createElement('nav');
    nav.className = 'legal-footer-links';
    nav.setAttribute('aria-label', 'Legal');
    nav.innerHTML = '<a href="/legal.html#privacy">Privacy / Privacidad</a><a href="/legal.html#cookies">Cookies</a><a href="/legal.html#copyright">Copyright / Derechos de autor</a>';
    (footer.querySelector('.container') || footer).appendChild(nav);
  }
})();
