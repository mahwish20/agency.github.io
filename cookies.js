/* Digital Divine Agency - cookie consent manager.
   Saves the visitor's choice in localStorage. Load your analytics or ad scripts
   only inside the listeners at the bottom, so they run only when allowed. */
(function () {
  var KEY = 'dd_cookie_prefs', prefs = null;
  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save(p) {
    p.essential = true; p.ts = Date.now(); prefs = p;
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
    document.dispatchEvent(new CustomEvent('ddcookies', { detail: p }));
  }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function closeAll() { document.querySelectorAll('.ck,.ckm').forEach(function (n) { n.remove(); }); }

  function banner() {
    closeAll();
    var b = el('<div class="ck" role="dialog" aria-label="Cookie consent"><h2>We value your privacy</h2>' +
      '<p>We use cookies to keep the site working, understand how it is used and improve it. You can accept all, reject non-essential cookies, or choose. See our <a href="cookies.html">Cookie Policy</a>.</p>' +
      '<div class="row"><button class="pill lm" data-a="all">Accept all</button><button class="pill" data-a="none">Reject non-essential</button><button class="pill" data-a="pref">Preferences</button></div></div>');
    b.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'all') { save({ analytics: true, functional: true, marketing: true }); closeAll(); }
      if (a === 'none') { save({ analytics: false, functional: false, marketing: false }); closeAll(); }
      if (a === 'pref') prefsModal();
    });
    document.body.appendChild(b);
  }

  function prefsModal() {
    closeAll(); var p = prefs || {};
    function row(id, t, d, on, dis) {
      return '<div class="it"><div><b>' + t + '</b><span>' + d + '</span></div><label class="sw"><input type="checkbox" id="ck_' + id + '"' + (on ? ' checked' : '') + (dis ? ' disabled' : '') + ' aria-label="' + t + '"><i></i></label></div>';
    }
    var m = el('<div class="ckm" role="dialog" aria-modal="true" aria-labelledby="ckt"><div class="box"><h2 id="ckt">Cookie preferences</h2>' +
      '<p style="color:var(--mut);margin:0 0 .6rem;font-size:.9rem">Choose which cookies you allow. Essential cookies are always on because the site needs them.</p>' +
      row('e', 'Essential', 'Navigation, security, forms and saving this choice.', true, true) +
      row('a', 'Analytics', 'Helps us see which pages are used so we can improve them.', p.analytics) +
      row('f', 'Functional', 'Remembers settings such as your theme.', p.functional) +
      row('m', 'Marketing', 'Measures advertising performance where we run ads.', p.marketing) +
      '<div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:1rem"><button class="pill dk" data-a="save">Save preferences</button><button class="pill" data-a="all">Accept all</button><button class="pill" data-a="none">Reject non-essential</button></div></div></div>');
    m.addEventListener('click', function (e) {
      if (e.target === m) { closeAll(); if (!prefs) banner(); return; }
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'save') save({ analytics: ck_a.checked, functional: ck_f.checked, marketing: ck_m.checked });
      if (a === 'all') save({ analytics: true, functional: true, marketing: true });
      if (a === 'none') save({ analytics: false, functional: false, marketing: false });
      closeAll();
    });
    m.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(); if (!prefs) banner(); } });
    document.body.appendChild(m); m.querySelector('[data-a=save]').focus();
  }

  function init() {
    prefs = load();
    if (!prefs) banner();
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-prefs]');
      if (t) { e.preventDefault(); prefsModal(); }
    });
  }
  window.DDCookies = { get: function () { return prefs; }, open: prefsModal };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  // Example: run analytics only when allowed
  // document.addEventListener('ddcookies', function (e) { if (e.detail.analytics) { /* load Google Analytics here */ } });
})();
