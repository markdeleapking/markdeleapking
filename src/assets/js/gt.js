// Google Analytics through the site's Google tag container (GTM-WWLSC4TW carries GA4 G-MRSQ2E936M).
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
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(s);
  }
  EV.forEach(function (e) { w.addEventListener(e, start, { passive: true }); });
  function whenIdle() {
    if ('requestIdleCallback' in w) idle = w.requestIdleCallback(start, { timeout: 3000 });
    else timer = setTimeout(start, 1500);
  }
  if (document.readyState === 'complete') whenIdle();
  else w.addEventListener('load', whenIdle, { once: true });
})();
