export type ContentStatus = "placeholder" | "verified";

export type PreferredContactMethod = "phone" | "email" | "form";

export type DayOfWeek =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  isPlaceholder: boolean;
  decorative?: boolean;
  focalPoint?: {
    x: number;
    y: number;
  };
}

export interface BusinessTeamMember {
  name: string;
  role: string;
  biography?: string;
  image?: ImageAsset;
  isPlaceholder: boolean;
}

export interface BusinessIdentity {
  name: string;
  legalName?: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  logo: ImageAsset;
  alternateLogo?: ImageAsset;
  favicon?: ImageAsset;
  owner?: BusinessTeamMember;
  team: readonly BusinessTeamMember[];
  yearEstablished?: number;
}

export interface PostalAddress {
  streetAddress: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  countryCode: string;
}

export interface BusinessContact {
  phone: string;
  phoneDisplay: string;
  email: string;
  websiteUrl: string;
  address?: PostalAddress;
  preferredContactMethod: PreferredContactMethod;
}

export interface BusinessHours {
  days: readonly DayOfWeek[];
  opens?: string;
  closes?: string;
  closed: boolean;
  label?: string;
  isPlaceholder: boolean;
}

export interface ServiceArea {
  name: string;
  region?: string;
  postalCodes?: readonly string[];
  description?: string;
  isPlaceholder: boolean;
}

export interface BusinessCredentials {
  licenseWording?: string;
  insuranceWording?: string;
  bondingWording?: string;
  associations: readonly string[];
}

export interface BrandingConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgrounds: {
    page: string;
    surface: string;
    muted: string;
    inverse: string;
  };
  text: {
    primary: string;
    muted: string;
    inverse: string;
    link: string;
  };
  headingFont?: string;
  bodyFont?: string;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  nextdoor?: string;
}

export interface ReputationConfig {
  reviewPlatformUrl?: string;
  averageRating?: number;
  reviewCount?: number;
}

export interface FeatureFlags {
  showContactForm: boolean;
  showProjects: boolean;
  showTestimonials: boolean;
  showServiceAreas: boolean;
  showEmergencyBanner: boolean;
  showFinancing: boolean;
  showScheduling: boolean;
  showAnnouncementBar: boolean;
  showReviewsPage: boolean;
}

export interface SocialSharingDefaults {
  title: string;
  description: string;
  image?: ImageAsset;
}

export interface IndexingSettings {
  allowIndexing: boolean;
  allowFollowing: boolean;
  blockPreviewDeployments: boolean;
}

export type LocalBusinessSchemaType =
  | "LocalBusiness"
  | "HomeAndConstructionBusiness"
  | "Electrician"
  | "GeneralContractor"
  | "HVACBusiness"
  | "HousePainter"
  | "Locksmith"
  | "MovingCompany"
  | "Plumber"
  | "RoofingContractor";

export type BusinessLocationModel = "service-area" | "storefront" | "hybrid";

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface LocalBusinessSeoConfig {
  schemaType: LocalBusinessSchemaType;
  locationModel: BusinessLocationModel;
  geo?: GeoCoordinates;
  priceRange?: string;
}

export interface SeoConfig {
  siteUrl: string;
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  locale: string;
  socialSharing: SocialSharingDefaults;
  indexing: IndexingSettings;
  localBusiness: LocalBusinessSeoConfig;
}

export interface IntegrationConfig {
  formEndpoint?: string;
  schedulingUrl?: string;
  mapEmbedUrl?: string;
  googleBusinessProfileUrl?: string;
}

export interface CallToAction {
  label: string;
  href: string;
  accessibleLabel?: string;
}

export interface BusinessStatistic {
  value: string;
  label: string;
  isPlaceholder: boolean;
}

export interface HomeHeroContent {
  eyebrow: string;
  heading: string;
  description: string;
  serviceAreaLabel: string;
  image?: ImageAsset;
  isPlaceholder: boolean;
}

export interface HomeTrustItem {
  title: string;
  detail: string;
  isPlaceholder: boolean;
}

export interface HomeBenefit {
  title: string;
  description: string;
  isPlaceholder: boolean;
}

export interface HomeProcessStep {
  title: string;
  description: string;
  isPlaceholder: boolean;
}

export interface HomeCallToActionContent {
  accent?: string;
  heading: string;
  description: string;
  isPlaceholder: boolean;
}

export interface HomepageContent {
  hero: HomeHeroContent;
  trustItems: readonly HomeTrustItem[];
  benefits: readonly HomeBenefit[];
  processSteps: readonly HomeProcessStep[];
  finalCallToAction: HomeCallToActionContent;
}

export interface Service {
  enabled: boolean;
  slug: string;
  category: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  commonTasks: readonly string[];
  image?: ImageAsset;
  benefits: readonly string[];
  isPlaceholder: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  serviceSlugs?: readonly string[];
  isPlaceholder: boolean;
}

export interface BeforeAfterImages {
  before: ImageAsset;
  after: ImageAsset;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  serviceCategory?: string;
  serviceSlug?: string;
  locationLabel?: string;
  images: readonly ImageAsset[];
  beforeAfter?: BeforeAfterImages;
  completedAt?: string;
  ownerApprovedTestimonial?: Testimonial;
  isPlaceholder: boolean;
}

export interface PageContent {
  eyebrow: string;
  heading: string;
  description: string;
  isPlaceholder: boolean;
}

export interface AboutPageContent extends PageContent {
  storyHeading: string;
  story: string;
  image?: ImageAsset;
}

export interface ServicesPageContent extends PageContent {
  categoryHeading: string;
  serviceAreaContext: string;
}

export interface ProjectsPageContent extends PageContent {
  emptyState: string;
}

export interface ServiceAreasPageContent extends PageContent {
  coverageDescription: string;
  emptyState: string;
}

export interface ContactPageContent extends PageContent {
  formHeading: string;
  formPlaceholder: string;
}

export interface ThankYouPageContent extends PageContent {
  nextSteps: string;
}

export interface SitePagesContent {
  about: AboutPageContent;
  services: ServicesPageContent;
  projects: ProjectsPageContent;
  serviceAreas: ServiceAreasPageContent;
  contact: ContactPageContent;
  thankYou: ThankYouPageContent;
}

export interface LegalSection {
  heading: string;
  paragraphs: readonly string[];
}

export interface LegalPageContent extends PageContent {
  reviewNotice: string;
  notLegalAdviceNotice: string;
  lastUpdatedLabel: string;
  sections: readonly LegalSection[];
}

export interface LegalContent {
  privacy: LegalPageContent;
  terms: LegalPageContent;
}

export interface Testimonial {
  quote: string;
  customerName: string;
  customerLocation?: string;
  sourceUrl?: string;
  isVerified: boolean;
  isPlaceholder: boolean;
}

export interface BusinessConfig {
  contentStatus: ContentStatus;
  identity: BusinessIdentity;
  contact: BusinessContact;
  hours: readonly BusinessHours[];
  services: readonly Service[];
  featuredServiceSlugs: readonly string[];
  serviceAreas: readonly ServiceArea[];
  freeEstimatesAvailable: boolean;
  emergencyServiceAvailable: boolean;
  financingAvailable: boolean;
  credentials: BusinessCredentials;
  branding: BrandingConfig;
  social: SocialLinks;
  reputation: ReputationConfig;
  callsToAction: {
    primary: CallToAction;
    secondary?: CallToAction;
  };
  guarantees: readonly string[];
  statistics: readonly BusinessStatistic[];
  homepage: HomepageContent;
  pages: SitePagesContent;
  legal: LegalContent;
  features: FeatureFlags;
  announcement?: string;
  projects: readonly Project[];
  testimonials: readonly Testimonial[];
  faqs: readonly FaqItem[];
  integrations: IntegrationConfig;
  seo: SeoConfig;
}
