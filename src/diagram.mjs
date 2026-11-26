// Small vertical flow diagrams as inline SVG. Layers run top to bottom; boxes in a layer are drawn side by side.
// Colors come from CSS custom properties so the diagram follows the light and dark themes.
import { esc } from './util.mjs';

const W = 380, PAD = 8, GAP = 10, LH = 19, VGAP = 38, CH = 7.7;

function wrap(text, max) {
  const lines = [];
  for (const part of String(text).split('\n')) {
    let cur = '';
    for (const w of part.split(' ')) {
      if (cur && (cur + ' ' + w).length > max) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    }
    if (cur) lines.push(cur);
  }
  return lines;
}

/** layers: [{ boxes: ['text', ...], via?: 'label on the arrow to the next layer', accent?: index }] */
export function diagram({ title, desc, layers, id = 'dg' }) {
  let y = 6;
  const rows = layers.map((L) => {
    const n = L.boxes.length;
    const bw = (W - 2 * PAD - GAP * (n - 1)) / n;
    const maxChars = Math.max(6, Math.floor((bw - 16) / CH));
    const wrapped = L.boxes.map((b) => wrap(b, maxChars));
    const h = Math.max(...wrapped.map((l) => l.length)) * LH + 20;
    const row = { L, n, bw, wrapped, h, y, xs: wrapped.map((_, k) => PAD + k * (bw + GAP)) };
    y += h + (L.via !== undefined ? VGAP : 0);
    return row;
  });
  const H = y + 6;
  let s = '';
  rows.forEach((r, i) => {
    const xs = r.xs;
    r.wrapped.forEach((lines, k) => {
      const accent = r.L.accent === k;
      s += `<rect x="${xs[k]}" y="${r.y}" width="${r.bw}" height="${r.h}" rx="6" class="dg-box${accent ? ' dg-acc' : ''}"/>`;
      lines.forEach((ln, li) => {
        s += `<text x="${xs[k] + r.bw / 2}" y="${r.y + 24 + li * LH - 4}" text-anchor="middle" class="dg-t">${esc(ln)}</text>`;
      });
    });
    const next = rows[i + 1];
    if (r.L.via !== undefined && next) {
      const y1 = r.y + r.h, y2 = next.y, mid = (y1 + y2) / 2;
      const from = r.xs.map((x) => x + r.bw / 2), to = next.xs.map((x) => x + next.bw / 2);
      from.forEach((x) => { s += `<path d="M${x} ${y1}V${mid}" class="dg-ln"/>`; });
      const all = [...from, ...to];
      s += `<path d="M${Math.min(...all)} ${mid}H${Math.max(...all)}" class="dg-ln"/>`;
      to.forEach((x) => { s += `<path d="M${x} ${mid}V${y2 - 1}" class="dg-ln"/><path d="M${x - 4} ${y2 - 7}L${x} ${y2 - 1}L${x + 4} ${y2 - 7}" class="dg-ar"/>`; });
      if (r.L.via) {
        const tw = r.L.via.length * 7 + 14;
        const cx = W / 2;
        s += `<rect x="${cx - tw / 2}" y="${mid - 10}" width="${tw}" height="20" rx="10" class="dg-lb"/><text x="${cx}" y="${mid + 4.5}" text-anchor="middle" class="dg-s">${esc(r.L.via)}</text>`;
      }
    }
  });
  return `<figure class="diagram"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${id}t ${id}d" xmlns="http://www.w3.org/2000/svg"><title id="${id}t">${esc(title)}</title><desc id="${id}d">${esc(desc)}</desc>${s}</svg></figure>`;
}
