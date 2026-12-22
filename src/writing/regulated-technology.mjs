export default {
  slug: 'regulated-technology',
  order: 3,
  title: 'Running technology in an audited company',
  description: 'How to run IT where audits are routine: what good evidence looks like, change control people accept, and how to modernize without losing control.',
  published: '2026-11-29',
  tag: 'Governance',
  summary: `Audited environments can be fast if you scale the evidence to the risk. That idea runs through testing, record keeping, change control that engineers will follow and the way you modernize without losing control.`,
  takeaways: [
    `Audit evidence shows that a system does what you say it does, kept current as the system changes. It's a habit that continues long after go-live.`,
    `Scale the effort to the risk. A system that holds financial records or customer data needs far more evidence than an internal wiki.`,
    `Change control works when the low-risk path is fast and the high-risk path is thorough, and when engineers can see which one they are on.`,
    `Keep audit evidence current every day, so that preparing for an audit takes no special month.`,
    `Explain risk to auditors and boards by saying what could go wrong, how likely it is, and which controls you have already tested.`,
  ],
  sections: [
    {
      h: 'What auditors want to see',
      blocks: [
        { p: `An auditor wants documented evidence that a system does what it is meant to do, consistently, in the way the business depends on. The vocabulary around it, such as controls, test plans and traceability, is only a way of organizing the evidence.` },
        { p: `The processes that matter most are the ones that affect customers, money or the numbers a company reports. Any system that creates, changes or stores one of those records is in scope.` },
        { p: `I worked in this environment as Senior Vice President, Technology at Agennix, which became publicly listed in 2009. Technology there answered to the board, to auditors and to regulators, and every core system lived in a controlled, audited environment. What follows is what I tell anyone starting in a company like it.` },
      ],
    },
    {
      h: 'What good records look like',
      blocks: [
        { p: `Whatever standard a company is audited against, the questions about electronic records are much the same. Good records come from the following.` },
        { ul: [
          `Systems that are tested, so that records are accurate, reliable and consistently produced.`,
          `Secure, computer-generated, time-stamped audit trails that record who changed what and when, without hiding the earlier value.`,
          `Access limited to authorized people, with unique user identities and sensible sign-in controls.`,
          `Records that can be retrieved and copied for an audit for as long as the retention rules require.`,
          `Approvals that are linked to their records and show who approved, when and what they were approving.`,
        ] },
        { p: `For a technology leader, the useful thing to know is that audit standards rarely name a product or a technology. They describe outcomes, and your job is to show how your own system produces them and to keep that explanation current.` },
      ],
    },
    {
      h: 'Scale the work to the risk',
      blocks: [
        { p: `The most common mistake I see is treating every system the same. Either everything is tested and documented to the highest standard, which makes the team slow and resentful, or nothing is categorized, and the one system that matters gets the same casual treatment as the rest.` },
        { p: `A short triage helps with both. I ask three questions of each system: does it create or change a record someone will audit, could a failure harm a customer or a reported number, and can a person catch an error before it matters? The answers place it in a tier, and each tier has a defined set of evidence.` },
        { h3: `A working checklist for a new or changed system` },
        { ol: [
          `Name the business process it supports and the audited records it touches.`,
          `Assign a risk tier and write one sentence explaining why.`,
          `Write requirements that a tester could check, and number them.`,
          `Map each requirement to a test and to the evidence that the test passed. That map is your traceability.`,
          `Confirm the vendor has been reviewed, with a record of how you decided.`,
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
        { p: `Put the control inside the pipeline where you can. If the build tool captures who approved a change, which tests ran and what was deployed, the evidence gets produced as a side effect of working, and nobody writes it up from memory the night before an audit. That's the approach I took later at GE Digital for customers with strict audit needs, with test evidence, traceability and formal change control built into the delivery pipeline.` },
        { p: `Measure the process. Track how long a standard change takes, how many changes need rework, and how many emergency changes you had. If emergency changes are rising, the normal path is too slow or too heavy.` },
      ],
    },
    {
      h: 'Audit readiness as a daily habit',
      blocks: [
        { p: `An audit is a request to show your work. If the work is organized every day, the audit is a conversation. If it is reconstructed, the audit is a scramble, and auditors can tell.` },
        { ul: [
          `Keep a current inventory of systems, owners, risk tiers and test status. One page per system is enough.`,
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
      h: 'Reviewing vendors',
      blocks: [
        { p: `You inherit the risk of the software you buy. You cannot vouch for what you cannot see, so the vendor relationship has to give you enough visibility to rely on their work.` },
        { p: `Scale the review the same way you scale testing. For a low-risk tool, a questionnaire and a read of the vendor's security report may do. For a system holding audited records, I expect a documented assessment of their development and quality practices, how they notify you of changes, what they test before a release, how they handle data and incidents, and the right to audit or to receive audit reports. Put those expectations in the contract. Check that you can get your data out, in a usable form, if you leave.` },
        { p: `Keep a vendor register with renewal dates and review dates. Cloud providers update their software on their own schedule, so your change control has to cover the changes you don't make yourself, usually through release notes, a test on a non-production copy and a defined window to review.` },
      ],
    },
    {
      h: 'Modernizing without losing control',
      blocks: [
        { p: `A system that passes its audits is valuable, and people are afraid to touch it. Teams sometimes freeze old systems for years because the fear of proving everything again feels larger than the cost of staying. That cost compounds in unsupported software and shrinking expertise.` },
        { p: `A modernization plan earns my trust when it does these things.` },
        { ul: [
          `Starts with the risk tier, so the highest-risk systems get the most careful path and the rest move first.`,
          `Defines the test approach before the build, and agrees it with quality. Requirements shouldn't be discovered at the end.`,
          `Reuses evidence. If the new platform is tested and approved once, applications on top of it inherit that work and only need their own configuration evidence.`,
          `Runs old and new in parallel for a defined period and compares outputs on the same inputs.`,
          `Migrates data with a documented reconciliation of counts, checksums and a sample reviewed by the process owner.`,
          `Keeps the old system readable for the retention period, even after it stops being used.`,
          `Automates the tests you'll have to run again and again.`,
        ] },
        { p: `Done this way, modernization shortens future audit work because the evidence is more current and more automated than what it replaces.` },
      ],
    },
    {
      h: 'Explaining risk to auditors and boards',
      blocks: [
        { p: `Auditors and board members ask different questions, but both want confidence that you know where the risk is and are managing it on purpose.` },
        { p: `For an auditor, show the control, the evidence that it operated, and what you do when it fails. For a board, translate. Which systems matter most, what could go wrong, how likely that is, what the impact would be, and what you've tested.` },
        { p: `Say what you don't know, bring the risk register with owners and dates, and keep the language simple. A director buried in terminology can't govern the risk. In an audited company, the risk tiers come first. Once every system has one, most of the other decisions get easier.` },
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
