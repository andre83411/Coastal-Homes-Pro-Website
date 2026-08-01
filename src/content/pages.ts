import type { SitePagesContent } from "@/types/business";

export const pages = {
  about: {
    eyebrow: "About",
    heading: "[PLACEHOLDER] A local service business built around practical help",
    description:
      "[PLACEHOLDER] Replace this introduction with a concise, client-approved explanation of who the business serves and what guides its work.",
    storyHeading: "[PLACEHOLDER] The company story",
    story:
      "[PLACEHOLDER] Replace this with the client’s factual origin story, relevant experience, and approach. Do not add years, milestones, or claims that the client has not verified.",
    image: {
      src: "/images/brand/placeholder-home-service-hero.webp",
      alt: "Placeholder image of a home-service technician preparing for a residential visit",
      width: 1821,
      height: 864,
      isPlaceholder: true,
      focalPoint: { x: 68, y: 50 },
    },
    isPlaceholder: true,
  },
  services: {
    eyebrow: "Services",
    heading: "[PLACEHOLDER] Practical services for local properties",
    description:
      "[PLACEHOLDER] Replace this with an accurate overview of the client’s service range, project fit, and how customers should get started.",
    categoryHeading: "Browse services by category",
    serviceAreaContext:
      "[PLACEHOLDER SERVICE AREA] Replace this with a verified, natural-language summary of the general coverage region.",
    isPlaceholder: true,
  },
  projects: {
    eyebrow: "Projects",
    heading: "Completed work and project details",
    description:
      "Only real, client-approved projects should appear here. Each published project can include its service category, general location, date, and approved imagery.",
    emptyState:
      "No verified project gallery is currently published. Contact the business to discuss the type of work you need.",
    isPlaceholder: true,
  },
  serviceAreas: {
    eyebrow: "Service areas",
    heading: "Where service is available",
    description:
      "Configured cities, counties, neighborhoods, or general regions appear here when they have been verified by the client.",
    coverageDescription:
      "[PLACEHOLDER SERVICE AREA] Replace this with a concise explanation of the client’s general travel and coverage area. Keep it useful and natural rather than listing locations for search engines.",
    emptyState:
      "No verified service areas are currently listed. Call or request a quote to ask whether your property is within the coverage area.",
    isPlaceholder: true,
  },
  contact: {
    eyebrow: "Contact",
    heading: "[PLACEHOLDER] Tell us about the work you need",
    description:
      "[PLACEHOLDER] Replace this with the client’s preferred contact expectations and an accurate summary of what information helps with the initial response.",
    formHeading: "Request a quote",
    formPlaceholder:
      "Share the basic project details below. Do not include payment information, government identifiers, medical information, or other sensitive personal data.",
    isPlaceholder: true,
  },
  thankYou: {
    eyebrow: "Thank you",
    heading: "[PLACEHOLDER] Your request has reached the next step",
    description:
      "[PLACEHOLDER] Replace this with the confirmation shown only after a successfully configured form submission.",
    nextSteps:
      "[PLACEHOLDER] Explain the client’s real response timeframe and what the customer should expect next. Do not promise a response time that has not been approved.",
    isPlaceholder: true,
  },
} as const satisfies SitePagesContent;
