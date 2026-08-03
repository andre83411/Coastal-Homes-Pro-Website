import { faqs } from "@/content/faqs";
import { homepage } from "@/content/home";
import { legal } from "@/content/legal";
import { pages } from "@/content/pages";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { validateBusinessConfig } from "@/lib/validate-business-config";
import type { BusinessConfig } from "@/types/business";

// Flyer-derived identity, contact, and service information remains provisional
// until an authorized business representative confirms it.
const coastalHomesProConfig = {
  contentStatus: "placeholder",
  identity: {
    name: "Coastal Homes Pro",
    tagline: "Elevate Every Space.",
    shortDescription: "Residential staging, painting, finish work, and light cosmetic property improvements.",
    longDescription: "Coastal Homes Pro presents a practical mix of home staging, organization, painting, wallpaper, finish carpentry, decorative upgrades, and light renovation support for residential properties.",
    logo: { src: "/images/brand/placeholder-logo.svg", alt: "Temporary Coastal Homes Pro text logo pending approval of the original logo", width: 320, height: 96, isPlaceholder: true },
    team: [],
  },
  contact: {
    phone: "+12025550123",
    phoneDisplay: "(202) 555-0123 [PLACEHOLDER]",
    email: "hello@example.com",
    websiteUrl: "https://coastalhomesprochp.com",
    preferredContactMethod: "form",
  },
  hours: [{ days: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"], closed: true, label: "Hours not yet confirmed", isPlaceholder: true }],
  services,
  featuredServiceSlugs: ["home-staging-organization", "painting-wall-finishes", "finish-carpentry-upgrades", "light-renovation-property-preparation"],
  serviceAreas: [],
  freeEstimatesAvailable: false,
  emergencyServiceAvailable: false,
  financingAvailable: false,
  credentials: { associations: [] },
  branding: {
    primaryColor: "#06666a",
    secondaryColor: "#0b2d42",
    accentColor: "#d7b98e",
    backgrounds: { page: "#f7faf9", surface: "#ffffff", muted: "#e5f3f1", inverse: "#0b2d42" },
    text: { primary: "#102a35", muted: "#49636a", inverse: "#ffffff", link: "#06666a" },
  },
  social: {},
  reputation: {},
  callsToAction: {
    primary: { label: "Request a quote", href: "/request-a-quote" },
    secondary: { label: "Call (202) 555-0123 [PLACEHOLDER]", href: "tel:+12025550123", accessibleLabel: "Call Coastal Homes Pro at placeholder number (202) 555-0123" },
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
    siteUrl: "https://coastalhomesprochp.com",
    defaultTitle: "Coastal Homes Pro | Staging, Painting & Finish Work",
    titleTemplate: "%s | Coastal Homes Pro",
    defaultDescription: "Explore provisional service information for Coastal Homes Pro, including staging, painting, wallpaper, finish carpentry, and light cosmetic property improvements.",
    locale: "en_US",
    socialSharing: { title: "Coastal Homes Pro", description: "Elevate Every Space. Quality. Style. Craftsmanship." },
    indexing: { allowIndexing: false, allowFollowing: false, blockPreviewDeployments: true },
    localBusiness: { schemaType: "HomeAndConstructionBusiness", locationModel: "service-area" },
  },
} as const satisfies BusinessConfig;

export const businessConfig: BusinessConfig = validateBusinessConfig(coastalHomesProConfig);
