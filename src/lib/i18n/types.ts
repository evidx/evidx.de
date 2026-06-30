/** Product name — change here to update everywhere. */
export const PRODUCT_NAME = "evidx";
export const MAIL_ADDRESS = "hi@digitalevidencetoolkit.org";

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

export type CaseStudyCard = {
  slug: string;
  title: string;
  subtitle: string;
  tags: string[];
  quote: string;
};

export type CaseStudyResult = {
  value: string;
  label: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: string;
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

  caseStudies: {
    label: string;
    headline: string;
    readCaseStudy: string;
    studies: CaseStudyCard[];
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
    imprint: string;
    privacy: string;
    contact: string;
    allRightsReserved: string;
    madeInGermany: string;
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
    lastUpdated: string;
  };

  caseStudyPage: {
    backToHomepage: string;
    theChallenge: string;
    theSolution: string;
    keyResults: string;
    whatsNext: string;
    readyHeadline: string;
    getInTouch: string;
  };

  caseStudyNewsroom: {
    title: string;
    metaTitle: string;
    subtitle: string;
    tags: string[];
    challenge: string;
    solution: string;
    results: CaseStudyResult[];
    quote: string;
    next: string;
    readyDescription: string;
  };

  caseStudyBroadcaster: {
    title: string;
    metaTitle: string;
    subtitle: string;
    tags: string[];
    challenge: string;
    solution: string;
    results: CaseStudyResult[];
    quote: string;
    next: string;
    readyDescription: string;
  };
};
