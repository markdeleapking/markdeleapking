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
