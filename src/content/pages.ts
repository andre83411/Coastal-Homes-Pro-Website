import type { SitePagesContent } from "@/types/business";

export const pages = {
  about: {
    eyebrow: "About Coastal Homes Pro",
    heading: "Practical support for a more polished residential space",
    description: "Coastal Homes Pro brings staging, surface finishes, decorative details, and light property preparation into one focused service offering.",
    storyHeading: "Company details awaiting confirmation",
    story: "The flyer introduces Coastal Homes Pro as a local Florida business serving homeowners, sellers, and investors. The legal business name, ownership, company history, team, years of experience, insurance wording, licenses, and exact service area have not yet been verified and are intentionally not presented as facts here.",
    isPlaceholder: true,
  },
  services: {
    eyebrow: "Services",
    heading: "Focused improvements for residential spaces",
    description: "Explore the service categories currently shown in Coastal Homes Pro marketing. Availability, location coverage, project minimums, and exact scope are confirmed during the inquiry process.",
    categoryHeading: "Browse provisional service categories",
    serviceAreaContext: "Exact cities and counties are still awaiting owner confirmation. Include the property city or ZIP code when requesting a quote.",
    isPlaceholder: true,
  },
  projects: {
    eyebrow: "Projects",
    heading: "A gallery will follow approved project submissions",
    description: "No flyer photograph is being presented as completed Coastal Homes Pro work until ownership and publishing permission are confirmed.",
    emptyState: "No owner-approved project photographs or descriptions are currently published. Placeholder and stock imagery are not represented as client work.",
    isPlaceholder: true,
  },
  serviceAreas: {
    eyebrow: "Service areas",
    heading: "Ask whether your property is currently covered",
    description: "The flyer references local Florida customers, but exact cities, counties, and travel limits have not yet been confirmed.",
    coverageDescription: "Provide the property city or ZIP code when you contact Coastal Homes Pro. No claim of statewide or South Florida-wide coverage is made at this stage.",
    emptyState: "No verified service-area list is currently published. Call or request a quote to ask about your location.",
    isPlaceholder: true,
  },
  contact: {
    eyebrow: "Request a quote",
    heading: "Tell Coastal Homes Pro about your property and project",
    description: "Share non-sensitive project basics so the business can confirm service fit, coverage, and the next step. Phone and email details are transcribed from the flyer and await owner confirmation.",
    formHeading: "Project inquiry",
    formPlaceholder: "The form is in safe development mode and will not deliver messages until an approved provider and recipient are configured.",
    isPlaceholder: true,
  },
  thankYou: {
    eyebrow: "Thank you",
    heading: "Your request has been submitted",
    description: "This page will be used after successful delivery is configured and tested.",
    nextSteps: "Response timing and follow-up expectations still require owner confirmation.",
    isPlaceholder: true,
  },
} as const satisfies SitePagesContent;
