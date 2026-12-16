// Questions recruiters, search firms and hiring managers ask first. Shown on /faq/ with FAQPage JSON-LD built from the same text.
// Facts: content/profile.md and src/site.mjs. Copy rules: content/voice.md (no city, no headcount, no dollar figures).
// Each entry: [question, answer paragraphs, [[href, link text], ...]]. The JSON-LD answer is the paragraphs joined.
export const FAQ = {
  updated: '2026-12-07',
  lede: 'Short answers to the questions recruiters, search firms and hiring managers usually ask first. Each one points to the page with the detail.',
  qa: [
    ['What roles is Mark King a fit for?', [
      'Executive and senior leadership roles in technology, and board and advisory roles.',
      'That covers technology leadership as CTO, CIO or head of technology, including IT and enterprise systems; product and program leadership for platform, security and AI products; security, reliability and operations; AI strategy, platforms and products; and engineering leadership for platform and infrastructure teams.',
    ], [['/roles/', 'Roles I fit, with proof'], ['/advisory/', 'Working with me'], ['/experience/', 'Experience']]],
    ['Where can Mark King work?', [
      'I am based in the United States and work on-site, hybrid or remote, for roles anywhere in the country.',
    ], [['/contact/', 'Contact']]],
    ['How much experience does he have?', [
      'More than 30 years. I was Senior Vice President, Technology at a publicly listed biopharmaceutical company, on the senior leadership team and answering to the board, the auditors and the regulators. I led a global engineering organization at GE Digital, building the SRE and platform functions with the engineering teams there, and engineering productivity for privacy, safety and security teams at Google.',
    ], [['/experience/', 'Every role in detail'], ['/resume/', 'Resume']]],
    ['What has he built?', [
      'Two companies. Sceptre, a software consultancy that delivered custom enterprise systems and ran profitably for seven years, and CloudVerg, founded in 2014. CloudVerg is founder-led.',
      'At CloudVerg I run more than a dozen live products, including ERPSav, Coprsetr, OneLifeVibe and PersonalAgent, with AI agents as the engineering team. Underneath them is Verg, a platform for teams that run their own machines: a private WireGuard mesh, access policy, monitoring and on-call, backups with restore tests and a deploy path with an evidence gate. One AI gateway with a cap per product cut AI spend by more than 70 percent without switching a feature off.',
    ], [['/work/', 'Case studies'], ['/guides/', 'Guides from the work']]],
    ['Does he still work hands-on?', [
      'Yes. I review code and architecture every day and I build with AI agents, which keeps my judgement current on what AI can and cannot do safely. In an executive role I spend my time where it helps the team most, which usually means clarity, standards and decisions.',
    ], [['/work/ai-native-engineering/', 'How I lead AI agents'], ['/leadership/', 'How I lead']]],
    ['Is he open to board and advisory work?', [
      'Yes. I take on board and advisory board roles where technology, security and AI matter to the business, and shorter advisory engagements with a written scope and a written answer.',
    ], [['/advisory/', 'Working with me'], ['/brief/', 'Executive brief']]],
    ['Where can I get his resume?', [
      'The resume is on the site as a web page and a two-page PDF. There is also a one-page executive brief for boards and search firms and a one-page reference sheet.',
    ], [['/resume/', 'Resume'], ['/brief/', 'Executive brief'], ['/reference/', 'Reference sheet']]],
    ['How do I reach Mark King?', [
      'Send a short note with some context through the contact form, by email at samarth.mark@outlook.com, or as a message on LinkedIn.',
    ], [['/contact/', 'Contact form'], ['https://www.linkedin.com/in/markdeleap/', 'LinkedIn']]],
  ],
};
