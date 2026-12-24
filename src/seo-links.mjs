// Body-area internal links added around every indexable page by layout.render: a visible breadcrumb trail
// (built from the page's own BreadcrumbList, so the two always match), a link home, and related pages
// for pages whose own copy links to few others. Page copy is never changed here.
import { esc } from './util.mjs';

const P = {
  about: ['/about/', 'About Mark DeLeap King'],
  advisory: ['/advisory/', 'Executive roles, advisory and board work'],
  contact: ['/contact/', 'Contact Mark DeLeap King'],
  experience: ['/experience/', 'Experience at Google, GE Digital and CloudVerg'],
  first90: ['/writing/first-90-days/', 'The first 90 days as a head of technology'],
  leadTopic: ['/topics/leadership/', 'Technology leadership and governance'],
  now: ['/now/', 'What I am working on now'],
  privacy: ['/privacy/', 'How this site handles your details'],
  proof: ['/proof/', 'Proof of work, dated and linked'],
  recovery: ['/writing/program-recovery/', 'Rescuing a technology program'],
  resume: ['/resume/', 'Resume of Mark DeLeap King'],
  roles: ['/roles/', 'Executive roles I fit'],
  work: ['/work/', 'Case studies of products I built'],
  writing: ['/writing/', 'Essays on technology leadership'],
};

export const RELATED = {
  '/about/': [P.experience, P.work, P.now],
  '/contact/': [P.advisory, P.roles, P.resume, P.privacy],
  '/leadership/': [P.first90, P.recovery, P.leadTopic, P.advisory],
  '/now/': [P.proof, P.work, P.writing, P.advisory],
  '/privacy/': [P.contact, P.about, P.now],
  '/proof/': [P.work, P.now, P.experience],
  '/work/': [P.proof, P.experience, P.writing],
};

export function crumbs(page) {
  if (page.body.includes('class="crumbs')) return '';
  const list = (page.ld || []).find((o) => o['@type'] === 'BreadcrumbList');
  if (!list) return '';
  const items = list.itemListElement;
  const trail = items.map((i, n) => (n === items.length - 1 ? `<span aria-current="page">${esc(i.name)}</span>` : `<a href="${new URL(i.item).pathname}">${esc(i.name)}</a>`)).join(' / ');
  return `<nav class="wrap crumbs seo-trail" aria-label="Breadcrumb">${trail}</nav>\n`;
}

export function seeAlso(page) {
  const list = RELATED[page.path];
  const links = list ? `<h2>Related pages</h2><ul>${list.map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul>` : '';
  return `<nav class="wrap see-also no-print" aria-label="Related pages and home">${links}<p><a href="/">Mark DeLeap King, executive and technology advisor</a></p></nav>`;
}

export function linked(page) {
  if (page.path === '/' || page.path === '/404.html' || page.noindex) return page.body;
  return `${crumbs(page)}${page.body}\n${seeAlso(page)}`;
}
