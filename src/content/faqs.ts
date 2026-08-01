import type { FaqItem } from "@/types/business";

export const faqs = [
  { question: "What services are currently listed?", answer: "The current flyer lists staging, decluttering and organization, painting, wallpaper installation, finish carpentry, trim work, accent walls, feature upgrades, light renovations, and punch-list work. Final availability and scope must be confirmed when you inquire.", isPlaceholder: true },
  { question: "Can I ask about preparing a home for sale or rent?", answer: "Yes. Use the quote request to describe the property, its location, the desired timeline, and whether the work relates to a sale or listing. The business will confirm whether the request is a fit.", serviceSlugs: ["home-staging-organization", "light-renovation-property-preparation"], isPlaceholder: true },
  { question: "Which locations are served?", answer: "The exact cities and counties served have not yet been verified. Include the property city or ZIP code in your inquiry so coverage can be confirmed.", isPlaceholder: true },
  { question: "Does light renovation include structural or regulated trade work?", answer: "No structural remodeling, electrical, plumbing, roofing, or other regulated trade service is represented on this website. Ask about the specific scope and whether another qualified trade or subcontractor would be required.", serviceSlugs: ["light-renovation-property-preparation"], isPlaceholder: true },
  { question: "Are estimates free?", answer: "The estimate policy has not yet been confirmed. Contact Coastal Homes Pro for the current process before scheduling.", isPlaceholder: true },
] as const satisfies readonly FaqItem[];
