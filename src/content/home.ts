import type { HomepageContent } from "@/types/business";

export const homepage = {
  hero: {
    eyebrow: "[PLACEHOLDER] Local property care",
    heading: "[PLACEHOLDER] Home repairs and property maintenance",
    description:
      "[PLACEHOLDER] Replace this with a direct, client-approved summary of the work offered and who the business serves.",
    serviceAreaLabel:
      "[PLACEHOLDER SERVICE AREA] Replace with verified cities, counties, or region",
    image: {
      src: "/images/brand/placeholder-home-service-hero.webp",
      alt: "Placeholder image of a home-service technician preparing tools beside a work van",
      width: 1821,
      height: 864,
      isPlaceholder: true,
      focalPoint: { x: 68, y: 50 },
    },
    isPlaceholder: true,
  },
  trustItems: [
    {
      title: "[PLACEHOLDER] Clear communication",
      detail: "Replace with an accurate, client-approved service commitment.",
      isPlaceholder: true,
    },
    {
      title: "[PLACEHOLDER] Respectful service",
      detail: "Replace with a verified description of the client’s approach.",
      isPlaceholder: true,
    },
    {
      title: "[PLACEHOLDER] Practical next steps",
      detail: "Replace with the client’s real quote or appointment process.",
      isPlaceholder: true,
    },
  ],
  benefits: [
    {
      title: "[PLACEHOLDER] Straightforward planning",
      description:
        "Explain how the client sets expectations about scope, timing, and communication.",
      isPlaceholder: true,
    },
    {
      title: "[PLACEHOLDER] Service centered on the property",
      description:
        "Describe a real, verified way the client protects and respects customer property.",
      isPlaceholder: true,
    },
    {
      title: "[PLACEHOLDER] A clear path to follow-up",
      description:
        "State how customers can ask questions or discuss next steps after service.",
      isPlaceholder: true,
    },
  ],
  processSteps: [
    {
      title: "[PLACEHOLDER] Tell us what you need",
      description: "Replace with the client’s verified inquiry and intake process.",
      isPlaceholder: true,
    },
    {
      title: "[PLACEHOLDER] Review the next step",
      description: "Explain how the client evaluates the request or prepares an estimate.",
      isPlaceholder: true,
    },
    {
      title: "[PLACEHOLDER] Schedule the work",
      description: "Describe the client’s actual scheduling and service workflow.",
      isPlaceholder: true,
    },
  ],
  finalCallToAction: {
    heading: "[PLACEHOLDER] Ready to discuss your project?",
    description:
      "[PLACEHOLDER] Replace with a concise, accurate invitation to request a quote or call the business.",
    isPlaceholder: true,
  },
} as const satisfies HomepageContent;
