// Press and media kit (/press/): bios in three lengths, photos with a credit line, talk topics, a fact sheet and downloads.
// Every fact here is also on /about/, /speaking/ and /resume/. /media redirects here in the Apache config.
import { esc } from './util.mjs';
import { SITE, EDUCATION, BIO_SHORT } from './site.mjs';
import { SPEAKING } from './career.mjs';
import { breadcrumbLd } from './layout.mjs';
import { btn } from './ui.mjs';

export const PRESS = {
  bio50: "Mark DeLeap King is an executive and technology advisor with more than 30 years across business, product, technology, programs, process, security and AI. He was Senior Vice President, Technology at a publicly listed company, led a global engineering organization at GE Digital, worked on engineering productivity at Google, and founded CloudVerg.",
  bio100: BIO_SHORT,
  bio250: [
    "I've spent more than 30 years leading technology for the people who depend on it. As Senior Vice President, Technology, I was part of the senior leadership team of a company that went public in 2009, where our technology budgets, risks and compliance answered to the board, auditors and regulators. At GE Digital I led a global engineering organization through cloud migration programs for enterprise customers, along with the budget and delivery governance that came with them. At Google I worked on engineering productivity for the teams protecting privacy, safety and security.",
    "I started CloudVerg in 2014 as a self-funded advisory practice, helping enterprise leaders with architecture and with programs that had gone off track. In 2023 I returned to CloudVerg to build its products. Today it runs more than a dozen live products, among them the Verg console for networking, security, monitoring and compliance evidence, ERPSav for cost recovery, Coprsetr for compliance and trust, and OneLifeVibe with GENIE. I take each one from the first idea to a live product with checkout and support, and I work with AI agents the way I worked with my teams: every task gets a clear brief, and what comes back gets a careful review.",
    'I work with companies and boards in four ways: as an executive, on contract or part time, as an advisor on a focused question, and as an independent voice on technology, cyber risk and AI. The executive roles I take on lead technology, product and programs, security and operations, or AI, at startups, growth companies and enterprises.',
  ],
  photos: [
    ['/mark-king.jpg', 'mark-king', 800, 800, 'Mark DeLeap King, head and shoulders, facing the camera.', 'Download the 800 x 800 photo'],
    ['/mark-face.png', 'mark-face', 460, 460, 'Mark DeLeap King, close portrait.', 'Download the 460 x 460 photo'],
  ],
  credit: 'Photo: Mark DeLeap King.',
};

export function pressPage() {
  const url = `${SITE.url}/press/`;
  const desc = 'Press and media kit for Mark DeLeap King: bios of 50, 100 and 260 words, photos with a credit line, talk topics, a fact sheet and the resume to download.';
  const t = PRESS;
  const w = (s) => s.trim().split(/\s+/).length;
  const bio = (label, paras) => `<section class="bio-block" aria-label="${esc(label)}"><h3>${esc(label)} (${w(paras.join(' '))} words)</h3>${paras.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`;
  const photos = t.photos.map(([src, name, width, height, alt, link]) => `<figure class="press-photo"><img src="${src}" width="${width}" height="${height}" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption><strong>${esc(name)}</strong> ${width} x ${height} pixels. ${esc(t.credit)}<br><a href="${src}" download>${esc(link)}</a></figcaption></figure>`).join('');
  const topics = SPEAKING.topics.map((x) => `<li><strong>${esc(x.h)}</strong> ${esc(x.t)} <span class="who">For ${esc(x.who.toLowerCase())}.</span></li>`).join('');
  const facts = [
    ['Name', 'Mark DeLeap King'],
    ['Roles', 'Executive and technology advisor. Founder of CloudVerg.'],
    ['Experience', 'More than 30 years leading business, product, technology, programs, process, security and AI. Senior Vice President, Technology at a publicly listed company; GE Digital; Google.'],
    ['Speaks and writes on', 'Leading AI agents like an engineering team, questions a board should ask about technology, security and AI, putting a ceiling on AI spend, technology in an audited company, the first 90 days leading technology, and getting a stalled program back on track.'],
    ['Based', 'United States. On-site, hybrid or remote.'],
    ['Company', 'CloudVerg LLC, founded in 2014.'],
    ['Book', 'Perceptions &amp; Realities (2025).'],
    ['Education', EDUCATION.map(esc).join('; ') + '.'],
    ['Photos', 'The two photos on this page are free to use with the credit line: ' + esc(t.credit)],
    ['Press contact', 'Use the contact form and choose "Press or expert comment". I reply within two working days.'],
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  const body = `<div class="wrap page-head hero-band"><p class="eyebrow">Press and media</p><h1>Press and media kit</h1><span class="rule" aria-hidden="true"></span><p class="lede">Bios in three lengths, photos with a credit line, talk topics, the facts and direct downloads. Everything here is ready to use.</p><p class="actions">${btn('/contact/?topic=press', 'Ask a press question')}${btn('/speaking/', 'Speaking and briefings', 'secondary')}</p></div>
<section class="wrap block" aria-labelledby="pr-bio-h"><h2 id="pr-bio-h">Bios</h2><p>Copy the length that fits. Each one is plain text.</p>${bio('Short', [t.bio50])}${bio('Medium', [t.bio100])}${bio('Long', t.bio250)}</section>
<section class="wrap block" aria-labelledby="pr-photo-h"><h2 id="pr-photo-h">Photos</h2><p>${esc(t.credit)} Download the full size file from each photo.</p><div class="press-photos">${photos}</div></section>
<section class="wrap block" aria-labelledby="pr-talk-h"><h2 id="pr-talk-h">Talk topics</h2><p>Talks and briefings for boards, leadership teams and engineering groups. Each topic comes from work I have done and written about. <a href="/speaking/">Formats and speaking page</a>.</p><ul class="plain press-topics">${topics}</ul></section>
<section class="wrap block" aria-labelledby="pr-facts-h"><h2 id="pr-facts-h">Fact sheet</h2><dl class="press-facts">${facts}</dl></section>
<section class="wrap block" aria-labelledby="pr-dl-h"><h2 id="pr-dl-h">Downloads</h2><ul class="plain"><li><a href="${SITE.pdf}" download>Resume (PDF)</a>: roles, results and education in two pages.</li><li><a href="/brief/">Executive brief</a>: one page for search firms and boards.</li><li><a href="/reference/">Reference sheet</a>: one page.</li><li><a href="/resume/">Resume as a web page</a>.</li></ul><p class="actions">${btn('/contact/?topic=press', 'Ask a press question')}${btn('/about/', 'About Mark DeLeap King', 'secondary')}</p></section>`;
  return {
    path: '/press/', title: 'Press and media kit | Mark DeLeap King',
    description: desc, current: '/press/', og: 'og/about.png', body,
    ld: [breadcrumbLd([['Home', '/'], ['Press and media kit', '/press/']]), {
      '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${url}#press`, url, name: 'Press and media kit', description: desc,
      mainEntity: { '@id': `${SITE.url}/#person` },
    }],
  };
}
