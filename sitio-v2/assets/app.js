/* ============================================================
   Rendicta · JS compartido (vanilla, sin dependencias)
   Reglas: §7.2 (cero librerías pesadas), §7.3 (prefers-reduced-motion
   detiene TODO: reveals, contadores y medidor).
   ============================================================ */
(function () {
  'use strict';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if (reduced) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: .12 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- contadores animados ----------
     El valor final SIEMPRE es el texto real (accesibilidad §7.3):
     con reduced-motion se pinta directo; si no, se anima hasta él. */
  function animate(el) {
    var target = parseFloat(el.dataset.count),
        pre = el.dataset.prefix || '',
        suf = el.dataset.suffix || '',
        dec = (String(el.dataset.count).split('.')[1] || '').length;
    function fmt(v) {
      return pre + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    }
    if (reduced) { el.textContent = fmt(target); return; }
    var t0 = performance.now(), dur = 1400;
    (function tick(t) {
      var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * e);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { animate(el); o.unobserve(el); } });
    }, { threshold: .4 });
    o.observe(el);
  });

  /* ---------- medidor de índice de exposición (arco) ---------- */
  var arc = document.getElementById('arc'), arcnum = document.getElementById('arcnum');
  if (arc && arcnum) {
    var C = parseFloat(arc.getAttribute('stroke-dasharray')) || 276.5;
    var VAL = parseFloat(arc.dataset.value || '68');
    var ao = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        if (reduced) { arc.style.strokeDashoffset = C * (1 - VAL / 100); arcnum.textContent = VAL; }
        else {
          requestAnimationFrame(function () { arc.style.strokeDashoffset = C * (1 - VAL / 100); });
          var t0 = performance.now();
          (function tick(t) {
            var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
            arcnum.textContent = Math.round(VAL * e);
            if (p < 1) requestAnimationFrame(tick);
          })(t0);
        }
        ao.unobserve(en.target);
      });
    }, { threshold: .4 });
    ao.observe(arc);
  }

  /* ---------- menú móvil (overlay carbón) ---------- */
  var toggle = document.querySelector('.nav-toggle'),
      mnav = document.querySelector('.mobile-nav'),
      mclose = document.querySelector('.mobile-nav .mn-close');
  function closeNav() { if (mnav) { mnav.classList.remove('open'); document.body.style.overflow = ''; } }
  if (toggle && mnav) {
    toggle.addEventListener('click', function () {
      mnav.classList.add('open'); document.body.style.overflow = 'hidden';
    });
  }
  if (mclose) mclose.addEventListener('click', closeNav);
  if (mnav) mnav.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* ---------- selector de idioma ----------
     Recuerda preferencia en localStorage. NUNCA auto-redirige por
     IP o locale del navegador (§6.2): un CFO mexicano con el sistema
     en inglés no aterriza en /en sin pedirlo. Los <a> del selector
     ya apuntan al equivalente exacto de la página (hardcodeado por
     página); aquí solo persistimos la elección al hacer clic. */
  document.querySelectorAll('.lang a[data-lang]').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('rendicta_lang', a.dataset.lang); } catch (e) {}
    });
  });

  /* ---------- precios: selector por rol de comprador ---------- */
  var ptabs = document.querySelectorAll('.price-tabs button');
  if (ptabs.length) {
    ptabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        ptabs.forEach(function (b) { b.setAttribute('aria-selected', 'false'); });
        btn.setAttribute('aria-selected', 'true');
        document.querySelectorAll('.price-panel').forEach(function (p) {
          p.hidden = (p.dataset.panel !== btn.dataset.tab);
        });
      });
    });
  }
})();
