/* Kalusugan Nav PH - shared script (plain JavaScript, no libraries)
   1. EN / TL language toggle, saved between pages
   2. Situation pickers on Benefits and Guide
   3. Mobile-safe: every storage call is wrapped, the site works without them */
(function () {
  'use strict';
  var KEY = 'kn-lang';

  function setAlt(lang) {
    var els = document.querySelectorAll('[data-alt-en]');
    for (var i = 0; i < els.length; i++) {
      var t = els[i].getAttribute(lang === 'tl' ? 'data-alt-tl' : 'data-alt-en');
      if (!t) continue;
      if (els[i].tagName === 'IMG') els[i].setAttribute('alt', t);
      else els[i].setAttribute('aria-label', t);
    }
  }

  function applyLang(lang) {
    lang = lang === 'tl' ? 'tl' : 'en';
    var sites = document.querySelectorAll('.site');
    for (var i = 0; i < sites.length; i++) sites[i].setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    var btns = document.querySelectorAll('[data-lang-set]');
    for (var j = 0; j < btns.length; j++) {
      btns[j].setAttribute('aria-pressed', btns[j].getAttribute('data-lang-set') === lang ? 'true' : 'false');
    }
    setAlt(lang);
  }

  function saved() {
    try {
      var v = window.localStorage.getItem(KEY);
      return v === 'tl' ? 'tl' : 'en';
    } catch (e) { return 'en'; }
  }

  function choose(lang) {
    applyLang(lang);
    try { window.localStorage.setItem(KEY, lang); } catch (e) {}
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-lang-set]') : null;
    if (b) { choose(b.getAttribute('data-lang-set')); return; }
    var p = ev.target.closest ? ev.target.closest('[data-pick]') : null;
    if (p) pick(p);
  });

  /* Situation picker: shows one group of results at a time */
  function pick(btn) {
    var k = btn.getAttribute('data-pick');
    var group = document.querySelectorAll('[data-pick]');
    for (var i = 0; i < group.length; i++) {
      var on = group[i].getAttribute('data-pick') === k;
      group[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) group[i].classList.add('on'); else group[i].classList.remove('on');
    }
    var cases = document.querySelectorAll('[data-case]');
    for (var j = 0; j < cases.length; j++) {
      if (cases[j].getAttribute('data-case') === k) cases[j].removeAttribute('hidden');
      else cases[j].setAttribute('hidden', '');
    }
    var res = document.getElementById('results');
    if (res) {
      setTimeout(function () {
        var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        res.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      }, 60);
    }
  }

  window.addEventListener('storage', function (e) { if (e.key === KEY) applyLang(saved()); });
  applyLang(saved());
})();
