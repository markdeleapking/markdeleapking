// AdSense loader for markdeleapking.com. External file so the Apache kill switch (ADSENSE_OFF) can switch it off.
(function () {
  var CLIENT = 'ca-pub-9935541520505198';
  function bot() {
    try {
      if (navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|prerender|preview|facebookexternalhit|bingpreview/i.test(navigator.userAgent)) return true;
    } catch (e) { /* ignore */ }
    return false;
  }

  // AdSense: Funding Choices (consent) first, then adsbygoogle.js, only on pages that carry an ad slot,
  // after the window load event and an idle moment so the page itself is never delayed.
  function adsense() {
    if (bot()) return;
    function add(id, s, cors) {
      if (document.getElementById(id)) return;
      var el = document.createElement('script');
      el.id = id; el.async = true; if (cors) el.crossOrigin = 'anonymous'; el.src = s;
      document.head.appendChild(el);
    }
    function inject() {
      add('googlefc-loader', 'https://fundingchoicesmessages.google.com/i/' + CLIENT + '?ers=1', false);
      add('adsbygoogle-loader', 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT, true);
    }
    function idle() { if ('requestIdleCallback' in window) requestIdleCallback(inject, { timeout: 3000 }); else setTimeout(inject, 1500); }
    if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
  }

  adsense();
})();
