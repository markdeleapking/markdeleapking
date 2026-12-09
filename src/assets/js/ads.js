// OneLifeVibe network placements and AdSense for markdeleapking.com. External file, no inline script.
// Quiet frames: real browsers only, mounted near the viewport, removed (partners) or replaced by a plain house link (ads)
// when the frame does not report ready within 9 s. Crawlers never load a frame. Boxes keep their reserved height.
(function () {
  var DOWN = 'olv-ads-down';
  var ORIGIN = 'https://ads.onelifevibe.com';
  function bot() {
    try {
      if (navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|prerender|preview|facebookexternalhit|bingpreview/i.test(navigator.userAgent)) return true;
      return Date.now() - Number(sessionStorage.getItem(DOWN) || 0) < 180000;
    } catch (e) { return false; }
  }
  var dark = !window.matchMedia || window.matchMedia('(prefers-color-scheme: dark)').matches;
  var BG = dark ? '12141d' : 'ffffff';

  function house(box) {
    var a = document.createElement('a');
    a.className = 'olv-house';
    a.href = '/work/';
    a.innerHTML = '<strong>Case studies</strong><span>Products I designed, built and run</span>';
    box.textContent = '';
    box.appendChild(a);
  }

  function mount(box) {
    var kind = box.getAttribute('data-olv');
    var site = 'markdeleapking';
    box.setAttribute('aria-label', kind === 'p' ? 'Trusted partners' : 'Sponsored');
    var src;
    if (kind === 'p') {
      var pos = box.getAttribute('data-pos');
      src = ORIGIN + '/p/' + site + '?' + (pos === 'home' ? 'pos=home&' : '') + 't=' + (dark ? 'dark' : 'light') + '&b=' + BG;
    } else {
      src = ORIGIN + '/s/' + site + '.' + box.getAttribute('data-slot') + '?u=' + encodeURIComponent(location.pathname) + '&t=' + (dark ? 'dark' : 'light');
    }
    var f = document.createElement('iframe');
    f.title = kind === 'p' ? 'Trusted partners' : 'Sponsored';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.setAttribute('sandbox', 'allow-scripts allow-popups allow-popups-to-escape-sandbox');
    f.className = 'olv-f';
    f.src = src;
    box.appendChild(f);
    var timer = setTimeout(function () {
      try { sessionStorage.setItem(DOWN, String(Date.now())); } catch (e) { /* private mode */ }
      fail();
    }, 9000);
    function fail() {
      window.removeEventListener('message', on);
      if (kind === 'p') box.remove(); else house(box);
    }
    function on(e) {
      if (e.source !== f.contentWindow) return;
      if (e.data && e.data.olvPartners === 'empty') { clearTimeout(timer); fail(); }
      else if (e.data && e.data.olvReady) { clearTimeout(timer); box.classList.add('ready'); }
    }
    window.addEventListener('message', on);
  }

  function olv() {
    var boxes = [].slice.call(document.querySelectorAll('[data-olv]'));
    if (!boxes.length) return;
    if (bot()) { boxes.forEach(function (b) { if (b.getAttribute('data-olv') === 'p') b.remove(); else house(b); }); return; }
    if (!('IntersectionObserver' in window)) { boxes.forEach(mount); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); mount(e.target); } });
    }, { rootMargin: '400px' });
    boxes.forEach(function (b) { io.observe(b); });
  }

  olv();
})();
