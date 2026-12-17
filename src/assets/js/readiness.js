// Board Readiness Score: adds up the answers, shows the result and draws the share card. Nothing is sent anywhere.
(function () {
  var BANDS = [
    [75, 'Ready', 'Your board has the basics in place. Test them under pressure and keep them current.'],
    [45, 'Building', 'Parts are in place. Close the weakest area first.'],
    [0, 'Exposed', 'The board would struggle with hard questions today. Start with ownership and a first report.']
  ];
  // groups: [{ id, answers: [0|1|2, ...] }] -> total and per area, each out of 100.
  function score(groups) {
    var got = 0, max = 0;
    var areas = groups.map(function (g) {
      var sum = g.answers.reduce(function (a, b) { return a + b; }, 0);
      got += sum; max += g.answers.length * 2;
      return { id: g.id, pct: Math.round(100 * sum / (g.answers.length * 2)) };
    });
    var total = Math.round(100 * got / max);
    var band = BANDS.filter(function (b) { return total >= b[0]; })[0];
    return { total: total, band: band[1], advice: band[2], areas: areas };
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { score: score }; return; }

  var form = document.getElementById('readiness');
  var out = document.getElementById('q-result');
  var canvas = document.getElementById('q-card');
  if (!form || !out || !canvas) return;
  var sections = Array.prototype.slice.call(form.querySelectorAll('.q-area'));

  function draw(r) {
    var c = canvas.getContext('2d');
    var font = function (w, s) { c.font = w + ' ' + s + 'px Figtree, system-ui, Arial, sans-serif'; };
    c.fillStyle = '#12100e'; c.fillRect(0, 0, 1200, 627);
    c.fillStyle = '#c98a4b'; c.fillRect(0, 0, 1200, 12);
    c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    c.fillStyle = '#f6f3ee'; font(700, 40); c.fillText('Board Readiness Score', 72, 100);
    c.fillStyle = '#beb6aa'; font(400, 26); c.fillText('AI and security', 72, 140);
    c.fillStyle = '#e6a86c'; font(800, 200); c.fillText(String(r.total), 64, 390);
    c.fillStyle = '#beb6aa'; font(400, 30); c.fillText('out of 100', 72, 440);
    c.fillStyle = '#f6f3ee'; font(700, 44); c.fillText(r.band, 72, 500);
    r.areas.forEach(function (a, i) {
      var y = 200 + i * 90;
      var title = sections[i].getAttribute('data-title');
      c.fillStyle = '#f6f3ee'; font(600, 28); c.fillText(title, 560, y);
      c.textAlign = 'right'; c.fillText(String(a.pct), 1128, y); c.textAlign = 'left';
      c.fillStyle = '#3a342c'; c.fillRect(560, y + 16, 568, 16);
      c.fillStyle = '#e6a86c'; c.fillRect(560, y + 16, 5.68 * a.pct, 16);
    });
    c.fillStyle = '#beb6aa'; font(400, 26); c.fillText('markdeleapking.com/board-readiness', 72, 580);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var r = score(sections.map(function (s) {
      return { id: s.getAttribute('data-area'), answers: Array.prototype.map.call(s.querySelectorAll('input:checked'), function (i) { return Number(i.value); }) };
    }));
    document.getElementById('q-total').textContent = r.total;
    document.getElementById('q-band').textContent = r.band + '. ' + r.advice;
    document.getElementById('q-pack').hidden = r.band === 'Ready';
    r.areas.forEach(function (a) {
      var li = out.querySelector('[data-result="' + a.id + '"]');
      li.querySelector('meter').value = a.pct;
      li.querySelector('.q-pts').textContent = a.pct + ' of 100';
    });
    out.hidden = false;
    form.hidden = true;
    draw(r);
    var h = document.getElementById('q-result-h');
    h.focus();
    h.scrollIntoView();
  });
  document.getElementById('q-save').addEventListener('click', function () {
    canvas.toBlob(function (blob) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'board-readiness-score.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    }, 'image/png');
  });
  document.getElementById('q-again').addEventListener('click', function () {
    form.reset();
    out.hidden = true;
    form.hidden = false;
    form.scrollIntoView();
  });
})();
