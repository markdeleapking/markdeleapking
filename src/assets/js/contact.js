// Contact form human check: Cloudflare Turnstile, interaction-only (most people never see anything).
// Loads only on /contact/, and only when someone touches the form. With no key configured the form works as before.
(function () {
  var form = document.querySelector('form.cform');
  if (!form) return;
  var slot = form.querySelector('[data-ts]');
  // Deep links such as /contact/?topic=advisory preselect the topic, and each topic shows what a useful first note holds.
  var topic = form.querySelector('#c-topic');
  var msg = form.querySelector('#c-message');
  var hints = {
    role: 'The role, who it reports to, and what has to be true in the first year.',
    contract: 'What you need done, how many hours or days a week you have in mind, and when it should start.',
    advisory: 'The decision or problem in front of you, who is involved, and the date it needs to be settled.',
    teardown: 'What the document is, who will read it and when, and the one question you want answered. It stays between us.',
    introduction: 'Who you would like me to meet, why, and what a good outcome looks like.',
    speaking: 'The audience, the date and place, and the question you want the room to leave with.',
    other: 'A few lines on what you have in mind.'
  };
  if (topic && msg) {
    var wanted = new URLSearchParams(location.search).get('topic');
    if (wanted && hints[wanted]) topic.value = wanted;
    var prompts = {};
    try { prompts = JSON.parse(form.getAttribute('data-prompts') || '{}'); } catch (e) { prompts = {}; }
    var role = new URLSearchParams(location.search).get('from');
    var own = Object.prototype.hasOwnProperty.call(prompts, role) ? prompts[role] : '';
    var show = function () { msg.placeholder = (topic.value === 'role' && own) || hints[topic.value] || hints.other; };
    topic.addEventListener('change', show);
    show();
  }
  // From an essay or guide ending: name the piece above the message and send its path with the note.
  var ref = form.querySelector('#c-ref');
  var note = form.querySelector('#c-ref-note');
  var from = new URLSearchParams(location.search).get('from');
  if (ref && note && from) {
    var pieces = {};
    try { pieces = JSON.parse(form.getAttribute('data-pieces') || '{}'); } catch (e) { pieces = {}; }
    if (Object.prototype.hasOwnProperty.call(pieces, from)) {
      ref.value = from;
      note.textContent = 'Asking about: ' + pieces[from];
      note.hidden = false;
    }
  }
  // The error page links back with ?again=1: put back what was typed. Kept in this tab only, from the moment of sending.
  var KEEP = ['name', 'email', 'company', 'topic', 'message', 'ref'];
  function save() { try { var d = {}; KEEP.forEach(function (k) { if (form.elements[k]) d[k] = form.elements[k].value; }); sessionStorage.setItem('mdk-contact', JSON.stringify(d)); } catch (e) { /* storage blocked */ } }
  if (new URLSearchParams(location.search).get('again')) {
    try {
      var old = JSON.parse(sessionStorage.getItem('mdk-contact') || '{}');
      KEEP.forEach(function (k) { if (old[k] && form.elements[k]) form.elements[k].value = old[k]; });
    } catch (e) { /* nothing kept */ }
  }
  var state = 'idle';
  var held = null;
  function token() { var i = form.querySelector('input[name="cf-turnstile-response"]'); return i ? i.value : ''; }
  // Sends the form without leaving the page, so a dropped connection keeps the text here and the button works again.
  var button = form.querySelector('button[type="submit"], button:not([type])');
  var widget = null;
  var sending = false;
  function say(text) {
    var p = form.querySelector('[data-unsent]');
    if (!p) { p = document.createElement('p'); p.setAttribute('data-unsent', ''); p.setAttribute('role', 'alert'); form.insertBefore(p, button ? button.closest('p') || button : null); }
    p.textContent = text;
    p.hidden = !text;
  }
  function unsent() {
    sending = false;
    if (button) button.disabled = false;
    if (widget !== null && window.turnstile) { window.turnstile.reset(widget); state = 'loading'; } else if (state === 'off') { state = 'idle'; } // a check works once
    say('Your message was not sent. Check your connection and try again. Your text is still here.');
  }
  function send() {
    if (sending) return;
    if (!window.AbortController) { form.submit(); return; }
    sending = true;
    if (button) button.disabled = true;
    say('');
    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, 45000);
    fetch(form.getAttribute('action'), { method: 'POST', body: new URLSearchParams(new FormData(form)), signal: stop.signal }).then(function (r) {
      clearTimeout(timer);
      var to = r.redirected && r.ok ? new URL(r.url).pathname : '';
      if (to === '/contact/sent/' || to === '/contact/error/') location.assign(to); else unsent();
    }).catch(function () { clearTimeout(timer); unsent(); });
  }
  // Cloudflare's check cannot run (an ad blocker, a VPN, an odd browser). Without it the server refuses the note, so the
  // page says what to do instead of sending. Error 200100 means the device clock is wrong.
  var trouble = '';
  function fail(code) {
    code = String(code);
    trouble = code === '200100' ? 'The security check needs the right date and time on your device. Set both to automatic in its settings, then reload this page. Your text is kept.'
      : code === 'blocked' ? 'The security check could not load, so your message was not sent. Switch off any ad blocker or VPN for this page, then press the button again. Your text is still here.'
      : 'The security check has trouble in this browser and keeps trying by itself. If it does not finish, switch off any ad blocker or VPN, or use another browser. Your text is still here.';
    if (held) say(trouble);
    if (code === 'blocked' && held) { clearTimeout(held); held = null; }
    return true;
  }
  function release() { var h = held; held = null; if (h) { clearTimeout(h); send(); } }
  function start() {
    if (state !== 'idle' || !slot) return;
    state = 'loading';
    fetch('/api/contact.php?config=1', { credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (c) {
      if (!c || !c.siteKey) { state = 'off'; release(); return; }
      var s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.onload = function () {
        widget = window.turnstile.render(slot, {
          sitekey: c.siteKey, action: 'contact', appearance: 'interaction-only', size: 'flexible',
          callback: function () { state = 'ready'; if (trouble) { trouble = ''; say(''); } release(); },
          'error-callback': fail
        });
      };
      s.onerror = function () { s.remove(); state = 'idle'; fail('blocked'); };
      document.head.appendChild(s);
    }).catch(function () { state = 'off'; release(); });
  }
  form.addEventListener('focusin', start);
  form.addEventListener('pointerdown', start);
  form.addEventListener('submit', function (e) {
    save();
    e.preventDefault();
    if (state === 'off' || token()) { send(); return; }
    // No token yet: hold the send, let the check finish, then send it for real.
    if (!held) held = setTimeout(function () { if (trouble) { held = null; return; } state = 'off'; release(); }, 20000);
    if (trouble && state !== 'idle') say(trouble);
    start();
  });
})();
