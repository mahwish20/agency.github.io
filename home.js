
(function(){
var r=document.documentElement;
document.getElementById('yr').textContent=new Date().getFullYear();
function isDark(){var t=r.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function sync(){r.style.setProperty('--cl',isDark()?'invert(1)':'none')}sync();
document.getElementById('themeBtn').onclick=function(){r.setAttribute('data-theme',isDark()?'light':'dark');sync()};
var b=document.getElementById('burger'),l=document.getElementById('links');
b.onclick=function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)};
l.querySelectorAll('a').forEach(function(a){a.onclick=function(){l.classList.remove('open');b.setAttribute('aria-expanded',false)}});
// work filters
var pills=document.querySelectorAll('.filters .pill'),cards=document.querySelectorAll('.wc');
pills.forEach(function(p){p.onclick=function(){pills.forEach(function(x){x.classList.remove('on')});p.classList.add('on');
cards.forEach(function(c){c.hidden=!(p.dataset.f==='all'||c.dataset.c===p.dataset.f)});document.getElementById('rail').scrollLeft=0}});
// ---- enhancements ----
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var prog=document.getElementById('prog'),nav=document.querySelector('.nav'),secs=[].slice.call(document.querySelectorAll('#home,section[id]')),nl=document.querySelectorAll('#links a');
function onScroll(){var h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);prog.style.width=(p*100)+'%';nav.classList.toggle('sc',h.scrollTop>10);
var cur='';secs.forEach(function(s){if(s.getBoundingClientRect().top<140)cur=s.id});nl.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// reveal + count-up
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.classList.add('in');
el.querySelectorAll('[data-count]').forEach(count);io.unobserve(el)})},{threshold:.15});
function count(n){var to=+n.dataset.count,s=performance.now();if(RM){n.textContent=to;return}(function f(x){var k=Math.min((x-s)/1400,1);n.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(s)}
document.querySelectorAll('.sec h2,.plan,.svc,.tile,.faqbox,.cform,.stat,.growth,.cta').forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
// rotating headline word
var W=['traffic','leads','sales','followers'],wi=0,rot=document.getElementById('rot');
if(!RM)setInterval(function(){rot.classList.add('out');setTimeout(function(){wi=(wi+1)%W.length;rot.textContent=W[wi];rot.classList.remove('out')},250)},2400);
// card spotlight
document.querySelectorAll('.svc').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
// offer countdown: set OFFER_END to a real future date, e.g. '2027-01-31T23:59:00+05:00'. Empty = hidden.
var OFFER_END='';
(function(){var end=Date.parse(OFFER_END);if(!end||end<=Date.now())return;
['cdw','cdlabel'].forEach(function(i){document.getElementById(i).hidden=false});
function tick(){var s=Math.max(0,Math.floor((end-Date.now())/1000));cdh.textContent=Math.floor(s/3600);cdm.textContent=String(Math.floor(s%3600/60)).padStart(2,'0');cds.textContent=String(s%60).padStart(2,'0');if(!s)clearInterval(iv)}
var iv=setInterval(tick,1000);tick()})();
// contact form -> Formspree
var f=document.getElementById('cf');
f.addEventListener('submit',function(e){e.preventDefault();var ok=true;
[['fn',0],['fe',1],['fm',0]].forEach(function(a){var el=document.getElementById(a[0]),v=el.value.trim(),g=a[1]?validEmail(v):v.length>0;el.classList.toggle('is-invalid',!g);if(!g)ok=false});
if(!ok||f.elements['_gotcha'].value)return;
var sv=[].map.call(document.querySelectorAll('[name=svc]:checked'),function(c){return c.value}).join(', ')||'Not specified',btn=f.querySelector('button[type=submit]'),out=document.getElementById('fok');
btn.disabled=true;btn.textContent='Sending...';out.textContent='';
fetch('https://formspree.io/f/xkjbveqd',{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify({name:fn.value.trim(),email:fe.value.trim(),services:sv,message:fm.value.trim(),_subject:'New website enquiry: '+sv})})
.then(function(r){if(!r.ok)throw 0;f.reset();out.textContent='Thank you! Your message has been sent. We will reply soon.'})
.catch(function(){out.textContent='Could not send. Please email digitaldivine@trelmontgroup.com instead.'})
.then(function(){btn.disabled=false;btn.textContent='Send message →'})});
})();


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



/* Digital Divine Agency - FAQ chatbot. Answers common questions, then hands off to a form (Formspree). */
(function () {
  var FAQ = [
    ['What services do you offer?', 'We offer website design and development, SEO/AEO, social media marketing and paid ads (Google and Meta). You can pick one service or combine them.'],
    ['How long until I see results?', 'Paid ads can bring enquiries within weeks. SEO and social media usually take three to six months to build momentum. Results depend on competition, budget and your market, so we do not guarantee rankings or sales.'],
    ['Do you work with clients abroad?', 'Yes. We are a remote agency operating from Islamabad, Pakistan, and work with clients in different countries over calls, chat and shared reports.'],
    ['How much does it cost?', 'Our one-time plans are USD 299, 399 and 499. For other work, we send a written proposal after learning about your goals. Ad budgets paid to platforms such as Google or Meta are separate from our fees.'],
    ['Do I need a long contract?', 'Terms are agreed in writing before work starts. Monthly packages follow the notice period in your service agreement.'],
    ['Where are you based?', 'We are a remote agency operating from Islamabad, Pakistan. Email: digitaldivine@trelmontgroup.com.'],
      ['What plans do you offer?', 'We have three plans. Launch is USD 299, Growth is USD 399 and Authority is USD 499, all one-time and including website design.'],
    ['What is in the Growth plan?', 'Growth includes website design, standard SEO/AEO, 3 years of hosting, 1 year domain, WhatsApp integration and 6 months of support.'],
    ['How do I book a strategy call?', 'Tap "Talk to our team" below to pick a time on our calendar.']
  ];
  var logo = "logo-sm.png?v=3";
  var fab = document.createElement('button');
  fab.className = 'cb-fab'; fab.setAttribute('aria-label', 'Open chat assistant'); fab.setAttribute('aria-expanded', 'false');
  fab.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 3h6A4.5 4.5 0 0 1 17 7.5v1.2A4.5 4.5 0 0 1 12.5 13H9.2L5 15.8l.7-3.4A4.5 4.5 0 0 1 2 8V7.5A4.5 4.5 0 0 1 6.5 3z"/><path stroke="#8fd653" stroke-width="1.6" stroke-linejoin="round" d="M12.5 10h5A4.5 4.5 0 0 1 22 14.5v.2a4.5 4.5 0 0 1-3.6 4.4l.6 3-3.8-2.7h-2.7A4.5 4.5 0 0 1 8 14.5 4.5 4.5 0 0 1 12.5 10z"/></svg>';
  var box = document.createElement('div');
  box.className = 'cb'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Chat assistant');
  box.innerHTML = '<div class="cb-h"><img src="' + logo + '" alt=""><div><b>Digital Divine Assistant</b><small>Quick answers, or talk to our team</small></div><button aria-label="Close chat">×</button></div><div class="cb-m" aria-live="polite"></div><div class="qr"></div><div class="cbf" hidden></div>';
  document.body.appendChild(fab); document.body.appendChild(box);
  var msgs = box.querySelector('.cb-m'), qr = box.querySelector('.qr'), cbf = box.querySelector('.cbf'), started = false;

  function say(t, who) { var d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = t; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; }
  function chips() {
    qr.hidden = false; cbf.hidden = true; qr.innerHTML = '';
    FAQ.forEach(function (f, i) { var b = document.createElement('button'); b.textContent = f[0]; b.onclick = function () { say(f[0], 'u'); setTimeout(function () { say(f[1], 'b'); chips(); }, 300); }; qr.appendChild(b); });
    var t = document.createElement('button'); t.className = 'hl'; t.textContent = 'Talk to our team'; t.onclick = function () { window.open('https://calendly.com/digital-divine-agency', '_blank', 'noopener'); }; qr.appendChild(t);
  }
  function toggle(open) {
    box.hidden = !open; fab.setAttribute('aria-expanded', open);
    if (open && !started) { started = true; say('Hi! I am the Digital Divine assistant. Pick a question below, or talk to our team.', 'b'); chips(); }
  }
  fab.onclick = function () { toggle(box.hidden); };
  box.querySelector('.cb-h button').onclick = function () { toggle(false); fab.focus(); };
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { toggle(false); fab.focus(); } });
})();


// founding client offer: shown once per visit
(function () {
  var d = document.getElementById('offer');
  if (!d || !d.showModal) return;
  try { if (sessionStorage.getItem('offerSeen')) return; } catch (e) {}
  function close() { d.close(); }
  d.querySelector('.x').addEventListener('click', close);
  d.querySelector('a').addEventListener('click', close);
  d.addEventListener('click', function (e) { if (e.target === d) close(); });
  setTimeout(function () {
    d.showModal();
    try { sessionStorage.setItem('offerSeen', '1'); } catch (e) {}
  }, 1200);
})();

// email must look like name@domain.tld
function validEmail(v) {
  return v.length <= 254 && v.indexOf('..') < 0 && v.charAt(0) !== '.' && v.indexOf('.@') < 0 &&
    /^[A-Za-z0-9._%+'-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/.test(v);
}

// check the email as soon as the visitor leaves the field, and focus the first field on arrival at the form
(function () {
  var email = document.getElementById('fe'), first = document.getElementById('fn');
  if (!email || !first) return;
  function check() { email.classList.toggle('is-invalid', !validEmail(email.value.trim())); }
  email.addEventListener('blur', function () { if (email.value) check(); });
  email.addEventListener('input', function () { if (email.classList.contains('is-invalid')) check(); });
  function focusFirst() { setTimeout(function () { first.focus({ preventScroll: true }); }, 100); }
  document.addEventListener('click', function (e) { if (e.target.closest('a[href="#cf"]')) focusFirst(); });
  if (location.hash === '#cf') focusFirst();
})();
