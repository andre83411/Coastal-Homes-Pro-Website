import type { Service } from "@/types/business";

// Service names and scope are transcribed from the flyer and remain provisional.
export const services = [
  {
    enabled: true,
    slug: "home-staging-organization",
    category: "Staging and organization",
    name: "Home staging and organization",
    shortDescription: "Prepare residential spaces for showing, listing, renting, or a more functional everyday setup.",
    longDescription: "Coastal Homes Pro lists professional home staging, decluttering, and organization among its services. The exact consultation process, furnishing options, project limits, and geographic availability still require owner confirmation.",
    commonTasks: ["Professional home staging", "Decluttering", "Organization"],
    benefits: ["Create a clearer, more intentional presentation", "Prepare a property for sale or rental conversations"],
    isPlaceholder: true,
  },
  {
    enabled: true,
    slug: "painting-wall-finishes",
    category: "Painting and wall finishes",
    name: "Painting and wall finishes",
    shortDescription: "Refresh interiors, exteriors, cabinetry, and feature walls with painting or wallpaper services.",
    longDescription: "The flyer lists interior, exterior, and cabinetry painting along with wallpaper installation. Availability, preparation standards, finish options, exclusions, and whether all listed painting services are currently offered must be confirmed before launch.",
    commonTasks: ["Interior painting", "Exterior painting", "Cabinetry painting", "Wallpaper installation", "Accent walls"],
    benefits: ["Refresh a room without a large renovation", "Coordinate wall treatments with staging or property preparation"],
    isPlaceholder: true,
  },
  {
    enabled: true,
    slug: "finish-carpentry-upgrades",
    category: "Carpentry and decorative upgrades",
    name: "Finish carpentry and decorative upgrades",
    shortDescription: "Add trim work, accent features, and focused decorative improvements to residential interiors.",
    longDescription: "The flyer identifies finish carpentry, trim work, accent walls, and feature upgrades. Materials, supported installations, project minimums, and any work requiring licensed trade partners remain to be confirmed.",
    commonTasks: ["Finish carpentry", "Trim work", "Accent walls", "Feature upgrades"],
    benefits: ["Give rooms a more finished appearance", "Target visible details that shape a space"],
    isPlaceholder: true,
  },
  {
    enabled: true,
    slug: "light-renovation-property-preparation",
    category: "Light renovation and property preparation",
    name: "Light renovation and punch-list work",
    shortDescription: "Coordinate cosmetic improvements and remaining punch-list items before a move, sale, rental, or room refresh.",
    longDescription: "Coastal Homes Pro advertises light renovations and punch-list work. This does not imply structural remodeling or regulated electrical, plumbing, roofing, or similar trade work. Exact scope and subcontractor requirements need owner confirmation.",
    commonTasks: ["Light cosmetic renovations", "Punch-list work", "Pre-listing property preparation", "Focused room improvements"],
    benefits: ["Bring several cosmetic details toward completion", "Prepare a property for its next use or presentation"],
    isPlaceholder: true,
  },
] as const satisfies readonly Service[];
