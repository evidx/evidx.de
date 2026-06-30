import { PUBLIC_PRODUCT_NAME } from "$env/static/public";

import type { TranslationSchema } from "./types";
export const en: TranslationSchema = {
  meta: {
    title: `${PUBLIC_PRODUCT_NAME} — Preserve web evidence, cryptographically signed`,
    description:
      "Capture, sign, and preserve web content as tamper-evident archives. Built for investigative journalists and newsrooms.",
  },

  header: {
    howItWorks: "How it works",
    // features: "Features",
    news: "News",
    partners: "Partners",
    talkToUs: "Talk to us",
  },

  hero: {
    tagline: "By investigators, for newsrooms.",
    headlinePre: "Online sources disappear. ",
    evidence: "evidence",
    opinion: "opinion",
    headlinePost: "Your evidence shouldn’t.",
    description:
      "Capture, preserve, and re-use web content — creating tamper-evident capsules that hold up under scrutiny. On your infrastructure, under your control.",
    proofNote: "In pilot with European investigative newsrooms.",
    ctaPrimary: "Book a call",
    ctaSecondary: "See how it works",
    screenshotAlt: `${PUBLIC_PRODUCT_NAME} desktop application`,
    ctaNote: "30-minute call and demo to hear about your workflows.",
  },

  partners: {
    supportedBy: "Supported by",
  },

  problem: {
    label: "The problem",
    headline: "The web disappears &mdash; at an incredible speed.",
    description: `Content is edited, deleted, taken down — often just when it matters most. ${PUBLIC_PRODUCT_NAME} lets you capture any web page, sign it cryptographically, and produce a tamper-evident archive that holds up under scrutiny. Built for investigative journalists and the teams behind them.`,
    deletedTitle: "Deleted",
    deletedDesc:
      "Pages vanish. Tweets disappear. Server errors replace evidence.",
    alteredTitle: "Altered",
    alteredDesc:
      "Press releases rewritten. Product pages quietly updated. No trace left.",
    unverifiableTitle: "Unverifiable",
    unverifiableDesc:
      "Screenshots can be faked. Archive.org can be slow, incomplete, or blocked.",
  },

  howItWorks: {
    label: "How it works",
    headline: "From capture to published evidence",
    subhead:
      "One workflow — from the moment you capture a page to a verifiable source in your published story.",
    captureTitle: "Capture",
    captureDesc:
      "One click turns any page — social media and logged-in content included — into a faithful, interactive capsule, made right on your machine.",
    verifyTitle: "Organise & collaborate",
    verifyDesc:
      "Build a shared source desk: organise captures, deep-link to the exact highlight, and collaborate with your team.",
    shareTitle: "Publish & embed",
    shareDesc:
      "Keep a capsule private, share it with your team, or publish and embed it on your own site. Private by default — nothing leaves your machine unless you choose.",
    c2paValid: "Captured by…",
    timestampVerified: "Timestamp verified",
    chainIntact: "Chain of custody intact",
    verifiableByAnyone: "Verifiable by anyone",
  },

  // features: {
  //   label: "Features",
  //   headline: "Everything you need to preserve evidence.",
  //   categories: [
  //     {
  //       name: "Capture",
  //       items: [
  //         {
  //           title: "One-click browser capture",
  //           description:
  //             "Capture directly from your browser – including logged-in content.",
  //         },
  //         {
  //           title: "Full WACZ archive",
  //           description:
  //             "Page, assets, DOM snapshot, screenshot and other assets — everything preserved.",
  //         },
  //         {
  //           title: "Tamper-evident from capture",
  //           description:
  //             "Integrity is established with every transaction. Starting from the moment of capture.",
  //         },
  //       ],
  //     },
  //     {
  //       name: "Sign",
  //       items: [
  //         {
  //           title: "C2PA cryptographic signing",
  //           description:
  //             "The same open standard used by major international newsrooms and media organizations.",
  //         },
  //         {
  //           title: "Server-witnessed timestamps",
  //           description:
  //             "Timestamps tied to your domain, providing independent proof of when content was archived.",
  //         },
  //         {
  //           title: "Verifiable chain of custody",
  //           description:
  //             "From capture to publication — every step is auditable and transparent.",
  //         },
  //       ],
  //     },
  //     {
  //       name: "Control",
  //       items: [
  //         {
  //           title: "Private by default",
  //           description:
  //             "Nothing leaves your machine unless you choose to. Your archives, your infrastructure.",
  //         },
  //         {
  //           title: "Team workspace",
  //           description:
  //             "Share and manage archives within your newsroom, with role-based access control.",
  //         },
  //         {
  //           title: "Interactive replay",
  //           description:
  //             "Share a live, explorable version of the archived page — fully verifiable.",
  //         },
  //       ],
  //     },
  //   ],
  // },

  trust: {
    label: "Zero-Trust & Compliance",
    headline: "Your data never touches our servers.",
    description:
      "On-premises deployment means your evidence stays on your infrastructure. Always.",
    cards: [
      {
        title: "GDPR-compliant",
        description:
          "Built in Germany, designed for European data protection standards from day one.",
      },
      {
        title: "eIDAS-aligned",
        description:
          "Cryptographic signatures aligned with European electronic identification standards.",
      },
      {
        title: "On-premises",
        description:
          "Deploy on your own infrastructure. No cloud dependency, no third-party data access.",
      },
      {
        title: "Courtroom and library-ready",
        description: "Built on standards designed to stand the test of time.",
      },
    ],
  },

  process: {
    label: "How we work",
    headline: "From scoping to production",
    description:
      "We work with your newsroom to integrate evidence preservation into existing workflows.",
    steps: [
      {
        number: "01",
        title: "Scoping",
        description:
          "Understand your team’s investigative workflow, technical environment, and compliance requirements. Define integration points and success criteria.",
      },
      {
        number: "02",
        title: "Integration",
        description: `Deploy ${PUBLIC_PRODUCT_NAME} on your infrastructure, configure signing, and connect to existing editorial systems. Training for your team included.`,
      },
      {
        number: "03",
        title: "Ongoing support",
        description:
          "Continuous updates, security patches, and feature development. Dedicated support for your newsroom’s evolving needs.",
      },
    ],
  },

  caseStudies: {
    label: "Case studies",
    headline: `How newsrooms use ${PUBLIC_PRODUCT_NAME}`,
    readCaseStudy: "Read case study",
    studies: [
      {
        slug: "investigative-newsroom",
        title: "National investigative newsroom",
        subtitle:
          "How a leading newsroom preserved critical evidence for a political accountability story",
        tags: ["Investigative", "Political reporting", "On-premises"],
        quote:
          "\u201CWe needed evidence that would hold up — not just for our editors, but for the courts.\u201D",
      },
      {
        slug: "regional-broadcaster",
        title: "Regional public broadcaster",
        subtitle:
          "Integrating evidence preservation into daily editorial workflows across multiple desks",
        tags: ["Broadcasting", "Team workflows", "GDPR-compliant"],
        quote: `\u201C${PUBLIC_PRODUCT_NAME} changed how our teams think about sourcing online content.\u201D`,
      },
    ],
  },

  team: {
    label: "Team",
    headline: "Built by investigators, for investigators",
    foundersHeadline: "Founders",
    members: [
      {
        name: "Basile Simon",
        role: "",
        bio: "Basile is a researcher working at the intersection of engineering, law, and journalism. He co-founded Airwars in 2014 and has designed archiving and verification workflows ever since.",
        photo: "/team/basile.png",
      },
      {
        name: "Niko Para",
        role: "",
        bio: "Niko co-founded Syrian Archive in 2014 and has since worked with NGOs and media organisations, including Security Force Monitor. He co-founded DOT • STUDIO with Tilman.",
        photo: "/team/niko.png",
      },
      {
        name: "Tilman Miraß",
        role: "",
        bio: "Tilman works at the intersection of technology, politics, and journalism. As a developer at Deutsche Welle, he built AI-powered tools for investigative journalism. He co-founded DOT • STUDIO in 2024.",
        photo: "/team/tilman.png",
      },
    ],
    supportHeadline: "Support staff",
    supportStaff: [
      { name: "Phương Trịnh", role: "Design and user experience" },
      { name: "Malie Bertram", role: "Engineering and customer support" },
    ],
    advisorsHeadline: "Advisors",
    // Each advisor is one HTML string. Use <strong> to bold (e.g. the name) and
    // <a href="…"> for links to profiles/affiliations. Example:
    //   "<strong>Jane Doe</strong> — Investigative editor at
    //    <a href=\"https://example.com\">Der Spiegel</a>."
    advisors: [
      "<strong>Mirko Lorenz</strong> — Innovation Manager, <a href='https://www.dw.com'>Deutsche Welle</a>; Chairman and former CEO, <a href='https://www.datawrapper.de/'>Datawrapper GmbH</a>",
      "<strong>Tessa Walsh</strong> — Senior Engineer, <a href='https://webrecorder.net/'>Webrecorder</a>; librarian and scholar in North America",
      "<strong>Beni Buess</strong> — Former head of product, <a href='https://livingdocs.io/en/'>Livingdocs AG</a>",
      "<strong>Michael Ertl</strong> — Editor / Chef vom Dienst, <a href='https://www.tagesschau.de/'>Tagesschau / ARD</a>",
    ],
  },

  fromTheField: {
    label: "From the field",
    headline: "News and Research",
    description: "Dispatches about our work, product, and collaborations.",
    readArticle: "Read article",
    viewAll: "All articles",
  },

  closingCta: {
    headline: "Let's talk about your newsroom.",
    description:
      "We help investigative teams preserve the evidence that matters. Tell us about your workflow.",
    cta: "Get in touch",
  },

  footer: {
    tagline: "Preserve web evidence, cryptographically signed.",
    imprint: "Imprint",
    privacy: "Privacy",
    contact: "Contact",
    allRightsReserved: "All rights reserved.",
    madeInGermany: "Made in Germany",
  },

  imprintPage: {
    title: "Imprint",
    subtitle:
      "Information pursuant to Section 5 of the German Telemedia Act (TMG)",
    responsibleLabel: "Responsible",
    responsibleContent: `${PUBLIC_PRODUCT_NAME}\nDOT STUDIO GmbH\nPrinzenstraße 85F\n10696 Berlin\nGermany\n\nHRB 260543B, Amtsgericht Berlin-Charlottenburg`,
    contactLabel: "Contact",
    representedByLabel: "Represented by",
    representedByContent: "Tilman Miraß, Geschäftsführer",
    vatLabel: "VAT ID",
    vatContent: "DE366365261",
    contentResponsibleLabel: "Responsible for content (§ 18 Abs. 2 MStV)",
    contentResponsibleContent:
      "Tilman Miraß\nDOT STUDIO GmbH\nPrinzenstraße 85F\n10696 Berlin\nGermany",
    disputeLabel: "Dispute Resolution",
    disputeContent:
      "The European Commission provides a platform for online dispute resolution (OS).",
    disputeNote:
      "We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.",
  },

  privacyPage: {
    title: "Privacy Policy",
    subtitle: "Datenschutzerklärung",
    overviewTitle: "1. Overview",
    overviewContent:
      "We take the protection of your personal data very seriously. This privacy policy informs you about how we handle your data when you visit our website. Personal data is collected on this website only to the extent technically necessary. Under no circumstances will the collected data be sold or otherwise transferred to third parties.",
    responsibleTitle: "2. Responsible party",
    responsibleIntro:
      "The responsible party for data processing on this website is:",
    responsibleContent: `DOT STUDIO GmbH\nPrinzenstraße 85F\n10696 Berlin\nGermany\n\nHRB 260543B, Amtsgericht Berlin-Charlottenburg`,
    dataCollectionTitle: "3. Data collection on this website",
    serverLogsTitle: "Server log files",
    serverLogsIntro:
      "The website provider automatically collects and stores information in server log files, which your browser automatically transmits. These are:",
    serverLogsList: [
      "Browser type and version",
      "Operating system",
      "Referrer URL",
      "Hostname of the accessing computer",
      "Time of the server request",
      "IP address",
    ],
    serverLogsNote:
      "This data cannot be attributed to specific persons. This data is not merged with other data sources. The basis for data processing is Art. 6 (1) (f) GDPR, which permits data processing for the purposes of fulfilling a contract or pre-contractual measures.",
    cookiesTitle: "Cookies",
    cookiesContent:
      "This website does not use cookies for tracking or analytics purposes. No third-party cookies are set.",
    emailContactTitle: "Contact by email",
    emailContactContent:
      "If you contact us by email, your request including all resulting personal data (name, email, content) will be stored and processed for the purpose of handling your inquiry. We will not share this data without your consent. Processing of this data is based on Art. 6 (1) (b) GDPR if your inquiry is related to the performance of a contract, or Art. 6 (1) (f) GDPR if the inquiry is based on legitimate interest.",
    hostingTitle: "4. Hosting",
    hostingContent:
      "This website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA. The personal data collected on this website is stored on Vercel's servers. This may include IP addresses, contact requests, meta and communication data, contract data, contact details, names, website accesses, and other data generated via a website. Vercel may process data in the United States. Data transfer to the US is covered by Vercel's compliance with the EU–US Data Privacy Framework.",
    hostingNote:
      "External hosting is carried out for the purpose of fulfilling our contract with potential and existing customers (Art. 6 (1) (b) GDPR) and in the interest of a secure, fast, and efficient provision of our online presence by a professional provider (Art. 6 (1) (f) GDPR).",
    rightsTitle: "5. Your rights",
    rightsIntro: "You have the right to:",
    rightsList: [
      "Request information about your stored personal data (Art. 15 GDPR)",
      "Request correction of inaccurate data (Art. 16 GDPR)",
      "Request deletion of your data (Art. 17 GDPR)",
      "Request restriction of data processing (Art. 18 GDPR)",
      "Object to data processing (Art. 21 GDPR)",
      "Request data portability (Art. 20 GDPR)",
    ],
    rightsNote:
      "If you believe that the processing of your data violates data protection law, you have the right to lodge a complaint with a supervisory authority.",
    thirdPartyTitle: "6. Third-party services",
    lastUpdated: "Last updated: February 2026",
  },

  caseStudyPage: {
    backToHomepage: "Back to homepage",
    theChallenge: "The challenge",
    theSolution: "The solution",
    keyResults: "Key results",
    whatsNext: "What’s next",
    readyHeadline: "Ready to preserve your newsroom’s evidence?",
    getInTouch: "Get in touch",
  },

  caseStudyNewsroom: {
    title: "National investigative newsroom",
    metaTitle: `Case Study: National Investigative Newsroom — ${PUBLIC_PRODUCT_NAME}`,
    subtitle:
      "How a leading newsroom preserved critical evidence for a political accountability story.",
    tags: ["Investigative", "Political reporting", "On-premises"],
    challenge:
      "A national newsroom was working on a long-running investigation into public officials&apo; social media conduct. Key evidence — tweets, public statements, and policy documents — was being deleted or modified faster than the team could document it. Standard screenshots were considered insufficient as evidence, and manual archiving was eating into investigative time.",
    solution: `The newsroom deployed ${PUBLIC_PRODUCT_NAME} on their own infrastructure, giving their investigative team a one-click tool to capture and cryptographically sign web content directly from authenticated sessions. Each archive was timestamped, signed via C2PA, and stored on-premises — fully under the newsroom&apo;s control.`,
    results: [
      { value: "200+", label: "Pages archived" },
      { value: "100%", label: "On-premises" },
      { value: "0", label: "Data shared externally" },
    ],
    quote: `\u201CWe needed evidence that would hold up — not just for our editors, but for the courts. ${PUBLIC_PRODUCT_NAME} gave us exactly that, without compromising our source protection.\u201D`,
    next: "The newsroom is expanding the deployment to additional investigative desks and exploring integration with their editorial CMS for direct embedding of verified archives in published stories.",
    readyDescription: "Let&apo;s talk about your investigative workflows.",
  },

  caseStudyBroadcaster: {
    title: "Regional public broadcaster",
    metaTitle: `Case Study: Regional Public Broadcaster — ${PUBLIC_PRODUCT_NAME}`,
    subtitle:
      "Integrating evidence preservation into daily editorial workflows across multiple desks.",
    tags: ["Broadcasting", "Team workflows", "GDPR-compliant"],
    challenge:
      "A regional public broadcaster with multiple editorial desks — politics, economy, and culture — needed a unified way to document online sources. Journalists across teams were using inconsistent methods: some took screenshots, others saved PDFs, and some relied on memory. When stories were challenged legally, the documentation was often insufficient.",
    solution: `${PUBLIC_PRODUCT_NAME} was deployed as a shared workspace across all editorial desks. Each journalist captures and signs web content through their own browser. Archives flow into a shared, searchable workspace where editors can review, annotate, and publish verified content. GDPR compliance was ensured by keeping all data on the broadcaster&apo;s infrastructure.`,
    results: [
      { value: "4", label: "Editorial desks" },
      { value: "30+", label: "Active journalists" },
      { value: "3 weeks", label: "To full deployment" },
    ],
    quote: `\u201C${PUBLIC_PRODUCT_NAME} changed how our teams think about sourcing online content. It\u2019s become part of the daily workflow — as natural as opening the browser.\u201D`,
    next: "The broadcaster is piloting an integration with their broadcast production system, enabling verified web archives to be referenced directly in on-air segments and factcheck segments.",
    readyDescription: "Let&apo;s talk about your editorial workflows.",
  },
};
