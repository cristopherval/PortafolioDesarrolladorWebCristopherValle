/* =========================================================
   Cristopher Valle — Portafolio
   Interacciones: menú, círculo que sigue al mouse, reveals
   ========================================================= */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
