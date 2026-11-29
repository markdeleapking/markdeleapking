export default {
  slug: 'regulated-technology',
  order: 3,
  title: 'Running technology in a validated, audited company',
  description: 'How to run IT where systems must be validated and audits are routine: what validation means, change control people accept, and how to modernize safely.',
  published: '2026-11-29',
  tag: 'Regulated industries',
  summary: `Validated environments can be fast if you scale the evidence to the risk. That idea runs through computer system validation, the electronic records rules, change control that engineers will follow and the way you modernize without losing your validated state.`,
  takeaways: [
    `Validation is evidence that a system does what you say it does, kept current as the system changes. It's a habit that continues long after go-live.`,
    `Scale the effort to the risk. A system that touches patient data or a regulated record needs far more evidence than an internal wiki.`,
    `Change control works when the low-risk path is fast and the high-risk path is thorough, and when engineers can see which one they are on.`,
    `Keep audit evidence current every day, so that preparing for an audit takes no special month.`,
    `Explain risk to auditors and boards by saying what could go wrong, how likely it is, and which controls you have already tested.`,
  ],
  sections: [
    {
      h: 'What validation means',
      blocks: [
        { p: `Computer system validation is the practice of showing, with documented evidence, that a computer system does what it is meant to do, consistently, in the way your regulated processes depend on. The vocabulary around it, such as qualification, protocols and traceability matrices, is only a way of organizing the evidence.` },
        { p: `In a life sciences company, the regulated processes are the ones that affect product quality, patient safety or the integrity of data submitted to a regulator. The shorthand for the rules that govern them is GxP, meaning good practice in clinical work, laboratory work, manufacturing and so on. Any system that creates, changes or stores a GxP record is in scope.` },
        { p: `I worked in this environment as Senior Vice President, Technology at Agennix, a clinical-stage biopharmaceutical company that became publicly listed in 2009. Technology there answered to the board, to auditors and to regulators, and the research, clinical and corporate platforms lived in a validated, audited environment. What follows is what I tell anyone starting in a company like it.` },
      ],
    },
    {
      h: 'What 21 CFR Part 11 asks for',
      blocks: [
        { p: `Part 11 is a US Food and Drug Administration regulation, in Title 21 of the Code of Federal Regulations. It sets out when the FDA will accept electronic records and electronic signatures as equivalent to paper records and handwritten signatures. It expects the following.` },
        { ul: [
          `Systems that are validated, so that records are accurate, reliable and consistently produced.`,
          `Secure, computer-generated, time-stamped audit trails that record who changed what and when, without hiding the earlier value.`,
          `Access limited to authorized people, with unique user identities and sensible sign-in controls.`,
          `Records that can be retrieved and copied for inspection for as long as the retention rules require.`,
          `Electronic signatures that are linked to their records, show the signer's name, the date and time and the meaning of the signature, and cannot be copied from one record to another.`,
        ] },
        { p: `For a technology leader, the useful thing to know is that the regulation doesn't name a product or a technology. It describes outcomes, and your job is to show how your own system produces them and to keep that explanation current. European rules such as Annex 11 to the EU GMP guidance cover similar ground, and the industry guidance known as GAMP is the common reference for a risk-based approach to validating software.` },
      ],
    },
    {
      h: 'Scale the work to the risk',
      blocks: [
        { p: `The most common mistake I see is treating every system the same. Either everything is validated to the highest standard, which makes the team slow and resentful, or nothing is categorized, and the one system that matters gets the same casual treatment as the rest.` },
        { p: `A short triage helps with both. I ask three questions of each system: does it create or change a regulated record, could a failure harm a patient or a submission, and can a person catch an error before it matters? The answers place it in a tier, and each tier has a defined set of evidence.` },
        { h3: `A working checklist for a new or changed system` },
        { ol: [
          `Name the business process it supports and the regulated records it touches.`,
          `Assign a risk tier and write one sentence explaining why.`,
          `Write requirements that a tester could check, and number them.`,
          `Map each requirement to a test and to the evidence that the test passed. That map is your traceability.`,
          `Confirm the vendor is qualified, with a record of how you decided.`,
          `Define who can do what in the system, and review that list on a schedule.`,
          `Document how records are backed up, retained and restored, and test the restore.`,
          `Approve the release with a named, accountable person, and file the evidence where an auditor can find it in minutes.`,
        ] },
      ],
    },
    {
      h: 'Change control that engineers do not hate',
      blocks: [
        { p: `Engineers hate change control when it is a form that arrives after the decision. They accept it when it is the way work gets done and when it saves them an argument later.` },
        { p: `I design it around three paths.` },
        { ul: [
          `Standard changes, which are low-risk, repeatable and pre-approved, such as a security patch with a known test or a configuration value inside an agreed range. They need a record and no meeting.`,
          `Normal changes, which are reviewed by the system owner and quality, with a defined impact assessment and test evidence.`,
          `Emergency changes, which are allowed because production fails on its own schedule, and which are reviewed within a fixed number of days afterward.`,
        ] },
        { p: `Put the control inside the pipeline where you can. If the build tool captures who approved a change, which tests ran and what was deployed, the evidence gets produced as a side effect of working, and nobody writes it up from memory the night before an audit. That's the approach I took later at GE Digital for regulated industrial customers, with validation evidence, traceability and formal change control built into the delivery pipeline.` },
        { p: `Measure the process. Track how long a standard change takes, how many changes need rework, and how many emergency changes you had. If emergency changes are rising, the normal path is too slow or too heavy.` },
      ],
    },
    {
      h: 'Audit readiness as a daily habit',
      blocks: [
        { p: `An audit is a request to show your work. If the work is organized every day, the audit is a conversation. If it is reconstructed, the audit is a scramble, and auditors can tell.` },
        { ul: [
          `Keep a current inventory of systems, owners, risk tiers and validation status. One page per system is enough.`,
          `File evidence as you go, in one place, with consistent names.`,
          `Run a small internal check every quarter: pick two systems and trace one requirement all the way to its test evidence.`,
          `Review user access on a schedule and keep the sign-off.`,
          `Hold a short review of every incident and deviation, with a named action and an owner, and close them on time.`,
          `Train people on the procedures they use, and keep the training record with the procedure.`,
        ] },
        { p: `When an auditor finds a gap, describe it accurately, say what you will do and by when, and then do it.` },
      ],
    },
    {
      h: 'Vendor qualification',
      blocks: [
        { p: `In a regulated company you inherit the risk of the software you buy. You cannot validate what you cannot see, so the vendor relationship has to give you enough visibility to rely on their work.` },
        { p: `Scale the review the same way you scale validation. For a low-risk tool, a questionnaire and a read of the vendor's security report may do. For a system holding regulated records, I expect a documented assessment of their development and quality practices, how they notify you of changes, what they test before a release, how they handle data and incidents, and the right to audit or to receive audit reports. Put those expectations in the contract. Check that you can get your data out, in a usable form, if you leave.` },
        { p: `Keep a vendor register with renewal dates and review dates. Cloud providers update their software on their own schedule, so your change control has to cover the changes you don't make yourself, usually through release notes, a test on a non-production copy and a defined window to review.` },
      ],
    },
    {
      h: 'Modernizing without breaking validation',
      blocks: [
        { p: `A validated state is valuable and fragile. Teams sometimes freeze old systems for years because the fear of revalidation feels larger than the cost of staying. That cost compounds in unsupported software and shrinking expertise.` },
        { p: `A modernization plan earns my trust when it does these things.` },
        { ul: [
          `Starts with the risk tier, so the most regulated systems get the most careful path and the rest move first.`,
          `Defines the validation approach before the build, and agrees it with quality. Requirements shouldn't be discovered at the end.`,
          `Reuses evidence. If the new platform is qualified once, applications on top of it inherit that work and only need their own configuration evidence.`,
          `Runs old and new in parallel for a defined period and compares outputs on the same inputs.`,
          `Migrates data with a documented reconciliation of counts, checksums and a sample reviewed by the process owner.`,
          `Keeps the old system readable for the retention period, even after it stops being used.`,
          `Automates the tests you'll have to run again and again.`,
        ] },
        { p: `Done this way, modernization shortens future validation work because the evidence is more current and more automated than what it replaces.` },
      ],
    },
    {
      h: 'Explaining risk to auditors and boards',
      blocks: [
        { p: `Auditors and board members ask different questions, but both want confidence that you know where the risk is and are managing it on purpose.` },
        { p: `For an auditor, show the control, the evidence that it operated, and what you do when it fails. For a board, translate. Which systems matter most, what could go wrong, how likely that is, what the impact would be, and what you've tested.` },
        { p: `Say what you don't know, bring the risk register with owners and dates, and keep the language simple. A director buried in terminology can't govern the risk. In a validated company, the risk tiers come first. Once every system has one, most of the other decisions get easier.` },
      ],
    },
  ],
  related: [
    ['Agennix', '/experience/#agennix'],
    ['GE Digital', '/experience/#ge-digital'],
    ['Advisory work', '/advisory/'],
    ['Leadership approach', '/leadership/'],
  ],
};
