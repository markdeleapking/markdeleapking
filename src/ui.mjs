// Small shared helpers for page code (kept apart so pages.mjs and pages-career.mjs do not import each other).
import { esc } from './util.mjs';
import { SITE } from './site.mjs';

/** A slot the PDF printer fills: the address and the phone number on the resume, the contact link elsewhere; empty on the web. */
export const pdfOnly = (text) => `<span class="print-only-inline" data-pdf="${esc(text)}"></span>`;
export const mail = () => (SITE.email ? `<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : '');
export const btn = (href, text, kind = 'primary', extra = '') => `<a class="btn btn-${kind}" href="${href}"${extra}>${text}</a>`;
export const sec = (num, id, title, inner, cls = '') => `<section class="wrap sec${cls ? ' ' + cls : ''}" id="${id}" aria-labelledby="${id}-h"><header class="sec-h">${num ? `<span class="num" aria-hidden="true">${num}</span>` : ''}<h2 id="${id}-h">${title}</h2></header>${inner}</section>`;
/** URL-safe id from a heading. */
export const slugify = (s) => String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** 2026-11-29 -> November 29, 2026 */
export const longDate = (iso) => `${MONTHS[+iso.slice(5, 7) - 1]} ${+iso.slice(8, 10)}, ${iso.slice(0, 4)}`;
/** The one-page executive brief, printed from /brief/ by scripts/resume-pdf.mjs. */
export const BRIEF_PDF = '/Mark-DeLeap-King-Executive-Brief.pdf';
/** The one-page reference sheet, printed from /reference/ by scripts/resume-pdf.mjs. */
export const REFERENCE_PDF = '/Mark-DeLeap-King-Reference-Sheet.pdf';
