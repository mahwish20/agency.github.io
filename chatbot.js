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
  var logo = (document.querySelector('script[src*="chatbot.js"]').src || '').replace('chatbot.js', 'logo-sm.png?v=3');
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
