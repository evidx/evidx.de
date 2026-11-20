export type FeatureItem = {
  title: string;
  description: string;
};

export type FeatureCategory = {
  name: string;
  items: FeatureItem[];
};

export type TrustCard = {
  title: string;
  description: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type TeamMember = {
  /** URL segment for the member's page at /team/{slug}. */
  slug: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  /** Profiles elsewhere (personal site, LinkedIn…), emitted as schema.org sameAs. */
  sameAs: string[];
};

export type SupportMember = {
  name: string;
  role: string;
};

export type TranslationSchema = {
  meta: {
    title: string;
    description: string;
  };

  header: {
    howItWorks: string;
    //features: string;
    news: string;
    about: string;
    partners: string;
    talkToUs: string;
  };

  hero: {
    tagline: string;
    headlinePre: string;
    evidence: string;
    opinion: string;
    headlinePost: string;
    description: string;
    proofNote: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaNote: string;
    screenshotAlt: string;
  };

  partners: {
    supportedBy: string;
  };

  problem: {
    label: string;
    headline: string;
    description: string;
    deletedTitle: string;
    deletedDesc: string;
    alteredTitle: string;
    alteredDesc: string;
    unverifiableTitle: string;
    unverifiableDesc: string;
  };

  howItWorks: {
    label: string;
    headline: string;
    subhead: string;
    captureTitle: string;
    captureDesc: string;
    verifyTitle: string;
    verifyDesc: string;
    shareTitle: string;
    shareDesc: string;
    c2paValid: string;
    timestampVerified: string;
    chainIntact: string;
    verifiableByAnyone: string;
    guideLink: string;
  };

  features: {
    label: string;
    headline: string;
    categories: FeatureCategory[];
  };

  trust: {
    label: string;
    headline: string;
    description: string;
    cards: TrustCard[];
  };

  process: {
    label: string;
    headline: string;
    description: string;
    steps: ProcessStep[];
  };

  team: {
    label: string;
    headline: string;
    foundersHeadline: string;
    members: TeamMember[];
    supportHeadline: string;
    supportStaff: SupportMember[];
    advisorsHeadline: string;
    /** Each entry is an HTML string — supports <strong> and <a href>. */
    advisors: string[];
  };

  fromTheField: {
    label: string;
    headline: string;
    description: string;
    readArticle: string;
    viewAll: string;
  };

  closingCta: {
    headline: string;
    description: string;
    cta: string;
  };

  footer: {
    tagline: string;
    about: string;
    imprint: string;
    privacy: string;
    contact: string;
    allRightsReserved: string;
    madeInGermany: string;
  };

  article: {
    backToNews: string;
  };

  partnersPage: {
    title: string;
    metaDescription: string;
    intro: string;
  };

  contactPage: {
    title: string;
    metaDescription: string;
    emailLabel: string;
    addressLabel: string;
    address: string;
    elsewhereLabel: string;
  };

  imprintPage: {
    title: string;
    subtitle: string;
    responsibleLabel: string;
    responsibleContent: string;
    contactLabel: string;
    representedByLabel: string;
    representedByContent: string;
    vatLabel: string;
    vatContent: string;
    contentResponsibleLabel: string;
    contentResponsibleContent: string;
    disputeLabel: string;
    disputeContent: string;
    disputeNote: string;
  };

  privacyPage: {
    title: string;
    subtitle: string;
    overviewTitle: string;
    overviewContent: string;
    responsibleTitle: string;
    responsibleIntro: string;
    responsibleContent: string;
    dataCollectionTitle: string;
    serverLogsTitle: string;
    serverLogsIntro: string;
    serverLogsList: string[];
    serverLogsNote: string;
    cookiesTitle: string;
    cookiesContent: string;
    emailContactTitle: string;
    emailContactContent: string;
    hostingTitle: string;
    hostingContent: string;
    hostingNote: string;
    rightsTitle: string;
    rightsIntro: string;
    rightsList: string[];
    rightsNote: string;
    thirdPartyTitle: string;
    analyticsTitle: string;
    analyticsContent: string;
    lastUpdated: string;
  };
};

/**
 * The site chrome around a page: header, footer and article navigation.
 * Translated separately so non-English articles get a matching shell
 * without translating the whole site.
 */
export type ShellTranslation = Pick<TranslationSchema, "header" | "footer" | "article">;
