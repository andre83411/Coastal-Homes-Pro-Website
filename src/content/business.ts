import { faqs } from "@/content/faqs";
import { homepage } from "@/content/home";
import { legal } from "@/content/legal";
import { pages } from "@/content/pages";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { validateBusinessConfig } from "@/lib/validate-business-config";
import type { BusinessConfig } from "@/types/business";

const placeholderBusinessConfig = {
  contentStatus: "placeholder",
  identity: {
    name: "[PLACEHOLDER] Example Home Services",
    legalName: "[PLACEHOLDER] Example Home Services LLC",
    tagline: "[PLACEHOLDER] Helpful service for the work your property needs",
    shortDescription:
      "[PLACEHOLDER] Replace this text with a short, accurate description of the client's business.",
    longDescription:
      "[PLACEHOLDER] Replace this text with an original, client-approved description covering the business, customers served, and approach to service.",
    logo: {
      src: "/images/brand/placeholder-logo.svg",
      alt: "Placeholder logo for Example Home Services",
      width: 320,
      height: 96,
      isPlaceholder: true,
    },
    team: [],
  },
  contact: {
    phone: "+12025550123",
    phoneDisplay: "(202) 555-0123 [PLACEHOLDER]",
    email: "hello@example.com",
    websiteUrl: "https://example.com",
    preferredContactMethod: "form",
  },
  hours: [
    {
      days: ["monday", "tuesday", "wednesday", "thursday", "friday"],
      opens: "08:00",
      closes: "17:00",
      closed: false,
      label: "[PLACEHOLDER] Weekday hours",
      isPlaceholder: true,
    },
    {
      days: ["saturday", "sunday"],
      closed: true,
      label: "[PLACEHOLDER] Closed",
      isPlaceholder: true,
    },
  ],
  services,
  featuredServiceSlugs: [
    "placeholder-home-repairs",
    "placeholder-property-maintenance",
    "placeholder-project-support",
  ],
  serviceAreas: [],
  freeEstimatesAvailable: false,
  emergencyServiceAvailable: false,
  financingAvailable: false,
  credentials: {
    associations: [],
  },
  branding: {
    primaryColor: "#1d4ed8",
    secondaryColor: "#0f172a",
    accentColor: "#f59e0b",
    backgrounds: {
      page: "#f8fafc",
      surface: "#ffffff",
      muted: "#e2e8f0",
      inverse: "#0f172a",
    },
    text: {
      primary: "#0f172a",
      muted: "#475569",
      inverse: "#ffffff",
      link: "#1d4ed8",
    },
  },
  social: {},
  reputation: {},
  callsToAction: {
    primary: {
      label: "[PLACEHOLDER] Request service",
      href: "/contact",
    },
    secondary: {
      label: "[PLACEHOLDER] View services",
      href: "/services",
    },
  },
  guarantees: [],
  statistics: [],
  homepage,
  pages,
  legal,
  features: {
    showContactForm: true,
    showProjects: false,
    showTestimonials: false,
    showServiceAreas: false,
    showEmergencyBanner: false,
    showFinancing: false,
    showScheduling: false,
    showAnnouncementBar: false,
    showReviewsPage: false,
  },
  projects,
  testimonials,
  faqs,
  integrations: {},
  seo: {
    siteUrl: "https://example.com",
    defaultTitle: "[PLACEHOLDER] Example Home Services",
    titleTemplate: "%s | [PLACEHOLDER] Example Home Services",
    defaultDescription:
      "[PLACEHOLDER] Replace this with an accurate search description for the client's business.",
    locale: "en_US",
    socialSharing: {
      title: "[PLACEHOLDER] Example Home Services",
      description:
        "[PLACEHOLDER] Replace this with an accurate social sharing description.",
    },
    indexing: {
      allowIndexing: false,
      allowFollowing: false,
      blockPreviewDeployments: true,
    },
    localBusiness: {
      schemaType: "HomeAndConstructionBusiness",
      locationModel: "service-area",
    },
  },
} as const satisfies BusinessConfig;

export const businessConfig: BusinessConfig = validateBusinessConfig(
  placeholderBusinessConfig,
);
