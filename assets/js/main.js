/* =========================================================
   Cristopher Valle — Portafolio
   Interacciones: idioma, círculo que sigue al mouse, reveals
   ========================================================= */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------
     0. Idioma (español / inglés)

     Los textos viven en assets/js/i18n.js. El HTML trae el
     español escrito; este bloque solo lo reemplaza si hace
     falta, asi que la pagina se lee completa aunque el JS
     falle o tarde.
     ------------------------------------------------------- */
  var STORAGE_KEY = 'cv-lang';
  var dict = window.I18N || {};
  var langButton = document.getElementById('langButton');

  function pickInitialLang() {
    var saved;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* modo privado */ }
    if (saved && dict[saved]) return saved;
    // Sin preferencia guardada: seguimos el idioma del navegador
    var nav = (navigator.language || 'es').toLowerCase();
    return nav.indexOf('en') === 0 ? 'en' : 'es';
  }

  function applyLang(lang) {
    var t = dict[lang];
    if (!t) return;

    document.documentElement.lang = t['meta.lang'] || lang;

    if (t['meta.title']) document.title = t['meta.title'];

    var desc = document.querySelector('meta[name="description"]');
    if (desc && t['meta.description']) desc.setAttribute('content', t['meta.description']);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n')];
      if (v != null) el.innerHTML = v;
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n-alt')];
      if (v != null) el.setAttribute('alt', v);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });

    document.querySelectorAll('[data-i18n-href]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n-href')];
      if (v != null) el.setAttribute('href', v);
    });

    document.body.dataset.lang = lang;
  }

  var currentLang = pickInitialLang();
  if (currentLang !== 'es') applyLang(currentLang);
  else document.body.dataset.lang = 'es';

  if (langButton) {
    langButton.addEventListener('click', function () {
      currentLang = currentLang === 'es' ? 'en' : 'es';
      applyLang(currentLang);
      try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) { /* modo privado */ }
    });
  }

  /* -------------------------------------------------------
     1. Menú lateral deslizante
     ------------------------------------------------------- */
  var menuButton = document.getElementById('menuButton');
  var menuPanel = document.getElementById('menuPanel');
  var menuOverlay = document.getElementById('menuOverlay');

  function setMenu(open) {
    document.body.classList.toggle('is-menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
    menuOverlay.hidden = !open;
  }

  if (menuButton && menuPanel && menuOverlay) {
    menuButton.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('is-menu-open'));
    });

    menuOverlay.addEventListener('click', function () { setMenu(false); });

    // Cerrar al navegar a un ancla desde el menú
    menuPanel.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('is-menu-open')) {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  /* -------------------------------------------------------
     2. Círculo "Ver proyecto" que sigue al cursor
     ------------------------------------------------------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer) {
    document.querySelectorAll('.project-media').forEach(function (media) {
      var circle = media.querySelector('.mouse-link');
      if (!circle) return;

      media.addEventListener('mousemove', function (e) {
        var rect = media.getBoundingClientRect();
        circle.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        circle.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });

      // Posición inicial al entrar, para que no salte desde la esquina
      media.addEventListener('mouseenter', function (e) {
        var rect = media.getBoundingClientRect();
        circle.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        circle.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      });
    });
  }

  /* -------------------------------------------------------
     3. Reveals al hacer scroll
     ------------------------------------------------------- */
  var revealItems = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        // Escalonado suave dentro de la misma fila del grid
        var delay = Number(entry.target.dataset.revealDelay || 0);
        setTimeout(function () {
          entry.target.classList.add('is-visible');
        }, delay);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.project-grid .reveal').forEach(function (el, i) {
      el.dataset.revealDelay = String((i % 2) * 90);
    });

    revealItems.forEach(function (el) { observer.observe(el); });
  }

  /* -------------------------------------------------------
     4. Año del copyright
     ------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
