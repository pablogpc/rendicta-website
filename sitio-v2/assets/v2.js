/* ============================================================
   Rendicta · V2 JS (vanilla, complementa app.js)
   1) Switch de variantes de servicios (solo mientras se decide A vs B)
   2) Acordeón en touch: primer tap expande, segundo tap navega
   ============================================================ */
(function () {
  'use strict';

  /* ---------- switch A/B servicios ---------- */
  var KEY = 'rendicta_svc_view';
  var btns = document.querySelectorAll('.svc-switch button');
  var views = document.querySelectorAll('[data-svc-view]');
  function setView(v) {
    btns.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.view === v)); });
    views.forEach(function (el) { el.hidden = (el.dataset.svcView !== v); });
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }
  if (btns.length) {
    btns.forEach(function (b) {
      b.addEventListener('click', function () { setView(b.dataset.view); });
    });
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved === 'bento' || saved === 'acc') setView(saved);
  }

  /* ---------- acordeón: soporte touch/teclado ---------- */
  var panels = document.querySelectorAll('.accp');
  var coarse = matchMedia('(hover: none)').matches;
  if (panels.length && coarse) {
    panels.forEach(function (p) {
      p.addEventListener('click', function (e) {
        if (!p.classList.contains('open')) {
          e.preventDefault();
          panels.forEach(function (o) { o.classList.remove('open'); });
          p.classList.add('open');
        }
      });
    });
  }
})();
