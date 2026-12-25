// Google Analytics through the site's Google tag container (GTM-WWLSC4TW carries GA4 G-MRSQ2E936M), and Microsoft
// Advertising UET (bat.js) on the same trigger.
// Consent Mode v2 defaults go in first: denied in the EEA, UK and Switzerland until a choice is made, granted elsewhere.
// The container loads after the first tap, key or scroll, or once the main thread is idle (bounded at 3 s), so LCP and INP are untouched.
(function () {
  'use strict';
  var GTM = 'GTM-WWLSC4TW';
  var REGIONS = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'];
  if (document.getElementById('gtm-loader')) return;
  var w = window;
  w.dataLayer = w.dataLayer || [];
  w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
  var off = { ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  var on = { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' };
  w.gtag('consent', 'default', Object.assign({ region: REGIONS, wait_for_update: 500 }, off));
  w.gtag('consent', 'default', on);
  // Microsoft UET (tag 187306722): its ad_storage default mirrors Google's above. Microsoft's consent mode takes no
  // region list, so the visitor's clock stands in for Google's region: denied on an EEA, UK or Swiss time zone.
  var ZONES = ['Europe/Vienna', 'Europe/Brussels', 'Europe/Sofia', 'Europe/Zagreb', 'Asia/Nicosia', 'Asia/Famagusta', 'Europe/Nicosia', 'Europe/Prague', 'Europe/Copenhagen', 'Europe/Tallinn', 'Europe/Helsinki', 'Europe/Mariehamn', 'Europe/Paris', 'Europe/Berlin', 'Europe/Busingen', 'Europe/Athens', 'Europe/Budapest', 'Europe/Dublin', 'Europe/Rome', 'Europe/Riga', 'Europe/Vilnius', 'Europe/Luxembourg', 'Europe/Malta', 'Europe/Amsterdam', 'Europe/Warsaw', 'Europe/Lisbon', 'Atlantic/Madeira', 'Atlantic/Azores', 'Europe/Bucharest', 'Europe/Bratislava', 'Europe/Ljubljana', 'Europe/Madrid', 'Africa/Ceuta', 'Atlantic/Canary', 'Europe/Stockholm', 'Atlantic/Reykjavik', 'Europe/Vaduz', 'Europe/Oslo', 'Arctic/Longyearbyen', 'Europe/London', 'Europe/Belfast', 'Europe/Zurich'];
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { /* old browser */ }
  w.uetq = w.uetq || [];
  w.uetq.push('consent', 'default', { ad_storage: ZONES.indexOf(tz) >= 0 ? 'denied' : 'granted' });

  // GA4 conversion events (generate_lead today: the contact form), sent only after a real success. A page queues one
  // as window.cvq.push([name, params, onceKey]), which works whatever order the scripts run in. Until the container has
  // loaded, an event waits in sessionStorage and goes out (after the consent defaults above) as soon as the container
  // is up, on this page or the next page of the visit, so a success that leaves the page at once still counts. onceKey
  // (an order or session id) sends it once per browser, so reloading a success page does not count it twice. No
  // personal data goes in params.
  var PENDING = 'gt_pending', SENT = 'gt_sent:', live = false;
  function trackEvent(name, params) {
    params = params || {};
    if (live) { w.gtag('event', name, params); return; }
    try {
      var q = JSON.parse(w.sessionStorage.getItem(PENDING) || '[]');
      q.push([name, params]);
      w.sessionStorage.setItem(PENDING, JSON.stringify(q));
    } catch (e) {
      w.gtag('event', name, params); // no storage: the dataLayer holds it until the container loads on this page
    }
  }
  function trackOnce(key, name, params) {
    try {
      if (w.localStorage.getItem(SENT + key)) return;
      w.localStorage.setItem(SENT + key, '1');
    } catch (e) { /* no storage: send anyway, GA4 drops a repeated purchase by transaction_id */ }
    trackEvent(name, params);
  }
  function flushPending() {
    var q = [];
    try {
      q = JSON.parse(w.sessionStorage.getItem(PENDING) || '[]');
      w.sessionStorage.removeItem(PENDING);
    } catch (e) { /* nothing held */ }
    for (var i = 0; i < q.length; i++) w.gtag('event', q[i][0], q[i][1] || {});
  }
  function track(a) {
    try {
      if (!a || !a[0]) return;
      if (a[2]) trackOnce(String(a[2]), String(a[0]), a[1]);
      else trackEvent(String(a[0]), a[1]);
    } catch (e) { /* analytics never breaks the page */ }
  }
  var early = w.cvq && w.cvq.length ? Array.prototype.slice.call(w.cvq) : [];
  w.cvq = { push: function () { for (var i = 0; i < arguments.length; i++) track(arguments[i]); } };
  w.cvTrack = function (name, params, onceKey) { track([name, params, onceKey]); };
  for (var k = 0; k < early.length; k++) track(early[k]);
  // A success page the server renders names its event in the markup:
  // <div hidden data-cv-event="generate_lead" data-cv-params='{"method":"contact"}' data-cv-once="KEY"></div>.
  // Without a once key it counts only on arrival from another page of this site (a form's redirect), never on a
  // reload, a Back or a visit from a link.
  function arrived() {
    try {
      var nav = w.performance.getEntriesByType('navigation')[0];
      if (nav && nav.type !== 'navigate') return false;
    } catch (e) { /* older browser: the referrer decides */ }
    var origin = (w.location && w.location.origin) || '';
    return origin !== '' && String(document.referrer || '').indexOf(origin + '/') === 0;
  }
  var marks = document.querySelectorAll ? document.querySelectorAll('[data-cv-event]') : [];
  for (var m = 0; m < marks.length; m++) {
    var mk = marks[m], params = {};
    try { params = JSON.parse(mk.getAttribute('data-cv-params') || '{}'); } catch (e) { params = {}; }
    var once = mk.getAttribute('data-cv-once') || '';
    if (once || arrived()) track([mk.getAttribute('data-cv-event'), params, once]);
  }

  // A link that matters names its event in the markup: <a data-cv-click="book_call_click" data-cv-place="program-review">.
  if (document.addEventListener) document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-cv-click]') : null;
    if (el) track([el.getAttribute('data-cv-click'), { place: el.getAttribute('data-cv-place') || '', page: (w.location && w.location.pathname) || '' }]);
  });

  var started = false, idle, timer;
  var EV = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
  function start() {
    if (started) return;
    started = true;
    EV.forEach(function (e) { w.removeEventListener(e, start, { passive: true }); });
    if (idle !== undefined && 'cancelIdleCallback' in w) w.cancelIdleCallback(idle);
    if (timer !== undefined) clearTimeout(timer);
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.id = 'gtm-loader'; s.async = true;
    s.onload = function () { live = true; flushPending(); };
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(s);
    (function(w,d,t,u,o){w[u]=w[u]||[],o.ts=(new Date).getTime();var n=d.createElement(t);n.src="https://bat.bing.net/bat.js?ti="+o.ti+("uetq"!=u?"&q="+u:""),n.async=1,n.onload=n.onreadystatechange=function(){var s=this.readyState;s&&"loaded"!==s&&"complete"!==s||(o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad"),n.onload=n.onreadystatechange=null)};var i=d.getElementsByTagName(t)[0];i.parentNode.insertBefore(n,i)})(window,document,"script","uetq",{ti:"187306722",enableAutoSpaTracking:true});
  }
  EV.forEach(function (e) { w.addEventListener(e, start, { passive: true }); });
  function whenIdle() {
    if ('requestIdleCallback' in w) idle = w.requestIdleCallback(start, { timeout: 3000 });
    else timer = setTimeout(start, 1500);
  }
  if (document.readyState === 'complete') whenIdle();
  else w.addEventListener('load', whenIdle, { once: true });
})();
