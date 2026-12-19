import type {
  StaticArticle,
  StaticOpportunity,
  StaticParticipantVoice,
  StaticPartner,
  StaticRepresentation,
  StaticService,
  StaticSpecialist,
  StaticStat,
  StaticTeamMember,
  StaticWomenCourseCard,
} from '@/data/staticData';

export interface SiteConfig {
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  entityName: string;
  nuel: string;
  nuit: string;
  address: string;
  headquarters: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
  adminPinHash: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroStatItem {
  value: string;
  label: string;
}

export interface HeroSectionData {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryBtnLabel: string;
  primaryBtnHref: string;
  secondaryBtnLabel: string;
  secondaryBtnHref: string;
  outlineBtnLabel: string;
  outlineBtnHref: string;
  cardEyebrow: string;
  cardTitle: string;
  cardMeta: string;
  cardPrice: string;
  cardCtaLabel: string;
  cardWhatsappMsg: string;
  cardStats: HeroStatItem[];
}

export interface MissionSectionData {
  eyebrow: string;
  title: string;
  body: string;
  goalStatement: string;
  image: string;
  imageAlt: string;
  pills: string[];
}

export interface PresidentSectionData {
  eyebrow: string;
  quote: string;
  body: string;
  photo: string;
  photoAlt: string;
  primaryBtnLabel: string;
  primaryBtnHref: string;
  secondaryBtnLabel: string;
  secondaryBtnHref: string;
}

export interface VideoSlide {
  id: string;
  tab: string;
  eyebrow: string;
  heading: string;
  pillars: { title: string; desc: string }[];
  caption: string;
  time: string;
}

export interface InstitutionalVideoData {
  eyebrow: string;
  title: string;
  subtitle: string;
  videoUrl?: string;
  connectsLabel: string;
  connectsPills: string[];
  bottomPrimaryLabel: string;
  bottomPrimaryHref: string;
  bottomSecondaryLabel: string;
  bottomSecondaryHref: string;
  slides: VideoSlide[];
}

export interface IndividualOfferItem {
  id: string;
  badge: string;
  badgeTone: 'green' | 'gold' | 'blue';
  title: string;
  description: string;
  prices: { label: string; value: string }[];
  ctaLabel: string;
  whatsappMsg: string;
  preview?: {
    heading: string;
    pill: string;
    rows: [string, string][];
  };
}

export interface ForIndividualsData {
  eyebrow: string;
  title: string;
  subtitle: string;
  offers: IndividualOfferItem[];
}

export interface CompanyServiceItem {
  id: string;
  title: string;
  description: string;
  featured?: boolean;
  badge?: string;
  previewTitle?: string;
  previewCaption?: string;
  priceText?: string;
  priceRows?: { label: string; value: string }[];
  ctaLabel: string;
}

export interface ForCompaniesData {
  eyebrow: string;
  title: string;
  subtitle: string;
  alsoLabel: string;
  alsoItems: string[];
  services: CompanyServiceItem[];
}

export interface OpportunityCardItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  applyUrl?: string;
  image?: string;
  videoUrl?: string;
  msg?: string;
}

export interface OpportunitiesData {
  eyebrow: string;
  title: string;
  items: OpportunityCardItem[];
}

export interface EventCardItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  outline?: boolean;
  href?: string;
  whatsappMsg?: string;
  mediaType?: 'media' | 'video';
  image?: string;
  pdfUrl?: string;
  pdfLabel?: string;
  videoUrl?: string;
  videoLabel?: string;
}

export interface EventsData {
  eyebrow: string;
  title: string;
  upcomingLabel: string;
  pastLabel: string;
  upcoming: EventCardItem[];
  past: EventCardItem[];
}

export interface MediaGalleryItem {
  id: string;
  tag: string;
  screenTitle: string;
  pill: string;
  caption: string;
  fill: string;
  image?: string;
  videoUrl?: string;
}

export interface MediaGalleryData {
  eyebrow: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  items: MediaGalleryItem[];
}

export interface NewMarketsStep {
  num: string;
  title: string;
  desc: string;
}

export interface NewMarketsData {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  whatsappMsg: string;
  steps: NewMarketsStep[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionData {
  eyebrow: string;
  title: string;
  items: FaqItem[];
}

export interface SocialItem {
  id: 'facebook' | 'instagram' | 'linkedin' | 'youtube' | 'whatsapp';
  name: string;
  handle: string;
  href: string;
}

export interface SocialBandData {
  eyebrow: string;
  title: string;
  items: SocialItem[];
}

export interface ContactSectionData {
  eyebrow: string;
  title: string;
  addressNote: string;
  subjectOptions: string[];
}

export interface FooterSectionData {
  copyrightText: string;
}

export interface ResearchItem {
  id: string;
  category: 'artigo' | 'pesquisa' | 'estudo' | 'relatorio';
  title: string;
  author: string;
  date: string;
  summary: string;
  body?: string;
  image?: string;
  pdfUrl?: string;
  pdfLabel?: string;
  externalUrl?: string;
  externalLabel?: string;
  hidden?: boolean;
}

export interface ResearchSectionData {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: ResearchItem[];
}

export interface SiteContent {
  config: SiteConfig;
  navbar: {
    topLocation: string;
    links: NavLinkItem[];
    contactLabel: string;
  };
  hero: HeroSectionData;
  mission: MissionSectionData;
  president: PresidentSectionData;
  institutionalVideo: InstitutionalVideoData;
  forIndividuals: ForIndividualsData;
  forCompanies: ForCompaniesData;
  opportunities: OpportunitiesData;
  events: EventsData;
  mediaGallery: MediaGalleryData;
  specialists: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: StaticSpecialist[];
  };
  articles: {
    eyebrow: string;
    title: string;
    items: StaticArticle[];
  };
  research?: ResearchSectionData;
  team: {
    eyebrow: string;
    title: string;
    items: StaticTeamMember[];
  };
  newMarkets: NewMarketsData;
  representations: {
    eyebrow: string;
    title: string;
    items: StaticRepresentation[];
  };
  partners: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaHeading: string;
    ctaSubheading: string;
    ctaBtnLabel: string;
    ctaWhatsappMsg: string;
    items: StaticPartner[];
  };
  stats: {
    eyebrow: string;
    title: string;
    items: StaticStat[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    leaveBtnLabel: string;
    leaveWhatsappMsg: string;
    items: StaticParticipantVoice[];
  };
  womenCourse: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: StaticWomenCourseCard[];
  };
  faq: FaqSectionData;
  socialBand: SocialBandData;
  contact: ContactSectionData;
  footer: FooterSectionData;
  legacy?: {
    services?: StaticService[];
    opportunities?: StaticOpportunity[];
  };
}
