/* Digital Divine Agency - FAQ chatbot. Answers common questions, then hands off to a form (Formspree). */
(function () {
  var FORM = 'https://formspree.io/f/xkjbveqd';
  var FAQ = [
    ['What services do you offer?', 'We offer SEO, social media marketing, paid ads (Google and Meta) and web design and development. You can pick one service or combine them.'],
    ['How long until I see results?', 'Paid ads can bring enquiries within weeks. SEO and social media usually take three to six months to build momentum. Results depend on competition, budget and your market, so we do not guarantee rankings or sales.'],
    ['Do you work with clients abroad?', 'Yes. We are a remote agency operating from Islamabad, Pakistan, and work with clients in different countries over calls, chat and shared reports.'],
    ['How much does it cost?', 'It depends on the scope. We prepare a written quotation or proposal after learning about your goals. Ad budgets paid to platforms such as Google or Meta are separate from our fees.'],
    ['Do I need a long contract?', 'Terms are agreed in writing before work starts. Monthly packages follow the notice period in your service agreement.'],
    ['Where are you based?', 'We are a remote agency operating from Islamabad, Pakistan. Email: digitaldivine@trelmontgroup.com, phone: +92 316 5176695.'],
      ['What plans do you offer?', 'We have three plans. Launch is web design for entrepreneurs, Growth combines SEO and social media marketing, and Authority covers Google and AI search (GEO/AEO). Each is tailored to your goals.'],
    ['What is in the Growth plan?', 'Growth includes monthly SEO and content, social media management, and lead tracking and reports.'],
    ['How do I book a strategy call?', 'Tap "Talk to our team" below and leave your details, or message us on WhatsApp at +92 316 5176695 and we will arrange a time.']
  ];
  var logo = (document.querySelector('script[src*="chatbot.js"]').src || '').replace('chatbot.js', 'mark-dark.png');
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
    var t = document.createElement('button'); t.className = 'hl'; t.textContent = 'Talk to our team'; t.onclick = form; qr.appendChild(t);
  }
  function form() {
    say('Talk to our team', 'u'); say('Please leave your details and we will get back to you.', 'b');
    qr.hidden = true; cbf.hidden = false;
    cbf.innerHTML = '<input id="cbn" placeholder="Your name" aria-label="Your name" autocomplete="name"><input id="cbe" type="email" placeholder="Email" aria-label="Email" autocomplete="email"><textarea id="cbm" rows="3" placeholder="How can we help?" aria-label="How can we help?"></textarea><input type="text" id="cbg" tabindex="-1" autocomplete="off" style="display:none"><div class="err" role="alert"></div><button class="pill dk" type="button" id="cbs" style="justify-content:center">Send</button><small>By submitting this form, you agree that Digital Divine Agency may use the information provided to respond to your inquiry and communicate with you regarding our services. Your information will be handled in accordance with our <a href="privacy-policy.html">Privacy Policy</a>.</small>';
    cbf.querySelector('#cbs').onclick = send; setTimeout(function () { cbf.querySelector('#cbn').focus(); }, 50);
  }
  function send() {
    var n = cbn.value.trim(), e = cbe.value.trim(), m = cbm.value.trim(), er = cbf.querySelector('.err');
    if (!n || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || !m) { er.textContent = 'Please enter your name, a valid email and a message.'; return; }
    if (cbg.value) return; er.textContent = ''; cbs.disabled = true; cbs.textContent = 'Sending...';
    fetch(FORM, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ name: n, email: e, message: m, _subject: 'Chatbot enquiry from ' + n, source: 'Website chatbot' }) })
      .then(function (r) { if (!r.ok) throw 0; say('Thank you, ' + n + '. We have your message and will reply by email soon.', 'b'); cbf.hidden = true; qr.hidden = false; chips(); })
      .catch(function () { cbs.disabled = false; cbs.textContent = 'Send'; er.textContent = 'Could not send. Please email digitaldivine@trelmontgroup.com instead.'; });
  }
  function toggle(open) {
    box.hidden = !open; fab.setAttribute('aria-expanded', open);
    if (open && !started) { started = true; say('Hi! I am the Digital Divine assistant. Pick a question below, or talk to our team.', 'b'); chips(); }
  }
  fab.onclick = function () { toggle(box.hidden); };
  box.querySelector('.cb-h button').onclick = function () { toggle(false); fab.focus(); };
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { toggle(false); fab.focus(); } });
})();
