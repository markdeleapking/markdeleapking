// resume.json: the record in the JSON Resume format (jsonresume.org), so an applicant tracking
// system, a recruiter's tool or an AI agent can read it without parsing HTML.
// Everything here is copied from data already on the site; nothing new is claimed.
import { SITE, LONG_BIO, EXPERIENCE, EDUCATION, SKILLS_CORE, SKILLS_TOOLS } from './site.mjs';

const MONTHS = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
const iso = (s) => (/^\d{4}$/.test(s) ? s : `${s.slice(-4)}-${MONTHS[s.slice(0, 3)] || '01'}`);

// 'Jul 2023 to present' -> { startDate: '2023-07' }; '2014 to 2018' -> { startDate: '2014', endDate: '2018' }
function span(dates) {
  const [from, to] = dates.split(' to ').map((x) => x.trim());
  const out = { startDate: iso(from) };
  if (to && !/present/i.test(to)) out.endDate = iso(to);
  return out;
}

export function resumeJson() {
  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    schemaVersion: 'v1.0.0',
    basics: {
      name: SITE.name,
      label: 'Executive and advisor: business, product, technology, programs, process, security',
      image: `${SITE.url}/mark-king.jpg`,
      email: SITE.email || undefined,
      // The phone number stays on the PDF only, as on the site.
      url: `${SITE.url}/`,
      summary: LONG_BIO[0],
      location: { countryCode: 'US' },
      profiles: [
        { network: 'LinkedIn', username: 'markdeleap', url: SITE.linkedin },
        { network: 'GitHub', username: 'markdeleapking', url: SITE.github },
        { network: 'Medium', username: 'markdeleapking', url: SITE.medium },
        { network: 'Introworth', username: 'markdeleapking', url: SITE.introworth },
        { network: 'The Org', username: 'mark-king', url: SITE.theorg },
      ],
    },
    work: EXPERIENCE.map((e) => ({
      name: e.org,
      position: e.role,
      url: e.org.startsWith('CloudVerg') ? `${SITE.company}/` : undefined,
      ...span(e.dates),
      summary: e.line,
      highlights: e.bullets || [],
    })),
    education: EDUCATION.map((line) => ({ name: line })),
    skills: [
      { name: 'Leadership and management', keywords: SKILLS_CORE },
      { name: 'Tools and platforms', keywords: SKILLS_TOOLS },
    ],
    languages: [{ language: 'English', fluency: 'Native' }, { language: 'Spanish', fluency: 'Professional working' }],
  };
}
