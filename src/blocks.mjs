// Page blocks shared by essays, guides and case studies. Data in, escaped HTML out.
import { esc } from './util.mjs';
import { diagram } from './diagram.mjs';

const items = (a) => a.map((x) => `<li>${esc(x)}</li>`).join('');
const table = (t) => `<figure class="tbl"><div class="tbl-scroll" role="region" aria-label="${esc(t.caption)}" tabindex="0"><table><thead><tr>${t.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div><figcaption>${esc(t.caption)}</figcaption></figure>`;

export const block = (b) => (b.p ? `<p>${esc(b.p)}</p>` : b.ul ? `<ul>${items(b.ul)}</ul>` : b.ol ? `<ol>${items(b.ol)}</ol>` : b.h3 ? `<h3>${esc(b.h3)}</h3>` : b.table ? table(b.table) : b.diagram ? diagram(b.diagram) : '');

/** Plain text of a block, for word counts. */
export const blockText = (b) => (b.p ? [b.p] : b.h3 ? [b.h3] : b.table ? [b.table.caption, ...b.table.head, ...b.table.rows.flat()] : b.diagram ? [b.diagram.desc] : b.ul || b.ol || []);

export const references = (refs) => (refs?.length ? `<section class="refs" aria-labelledby="refs-h"><h2 id="refs-h">Sources</h2><ul>${refs.map((r) => `<li><a href="${esc(r.url)}">${esc(r.title)}</a>, ${esc(r.publisher)}</li>`).join('')}</ul></section>` : '');
