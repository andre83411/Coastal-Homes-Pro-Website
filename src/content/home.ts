import type { HomepageContent } from "@/types/business";

export const homepage = {
  hero: {
    eyebrow: "Elevate Every Space.",
    heading: "Stage, refresh, and prepare the spaces that matter",
    description: "Coastal Homes Pro offers practical support for residential staging, organization, painting, wallpaper, finish details, and light cosmetic improvements.",
    serviceAreaLabel: "Service area confirmation pending — ask whether your property is currently covered.",
    isPlaceholder: true,
  },
  trustItems: [
    { title: "For homeowners", detail: "Plan a focused room refresh or cosmetic property improvement.", isPlaceholder: true },
    { title: "For sellers", detail: "Discuss staging, decluttering, painting, and pre-listing punch-list needs.", isPlaceholder: true },
    { title: "For property investors", detail: "Explore practical updates for a sale or rental property.", isPlaceholder: true },
  ],
  benefits: [
    { title: "Practical service categories", description: "Bring staging, finishes, and cosmetic preparation into one project conversation.", isPlaceholder: true },
    { title: "Interior-focused approach", description: "Prioritize the visible details that affect how a residential space feels and presents.", isPlaceholder: true },
    { title: "Scope confirmed before scheduling", description: "Share the property and project details so service fit, coverage, and next steps can be confirmed.", isPlaceholder: true },
  ],
  processSteps: [
    { title: "Describe the property", description: "Share the city or ZIP code, property type, desired service, and current condition.", isPlaceholder: true },
    { title: "Review the scope", description: "Coastal Homes Pro can confirm whether the request, location, and timing are a fit.", isPlaceholder: true },
    { title: "Plan the next step", description: "Scheduling, estimating, and project expectations will be confirmed directly with the business.", isPlaceholder: true },
  ],
  finalCallToAction: {
    accent: "Quality. Style. Craftsmanship.",
    heading: "Ready to improve or prepare your space?",
    description: "Request a quote with the basic project details, or call Coastal Homes Pro to discuss service fit.",
    isPlaceholder: true,
  },
} as const satisfies HomepageContent;
