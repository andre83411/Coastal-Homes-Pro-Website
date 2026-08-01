import type { BusinessConfig } from "@/types/business";

export interface NavigationItem {
  href: string;
  label: string;
}

export function getPrimaryNavigation(config: BusinessConfig): readonly NavigationItem[] {
  const items: NavigationItem[] = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
  ];

  if (config.features.showProjects && config.projects.length > 0) {
    items.push({ href: "/projects", label: "Projects" });
  }

  if (config.features.showServiceAreas && config.serviceAreas.length > 0) {
    items.push({ href: "/service-areas", label: "Service Areas" });
  }

  items.push({ href: "/contact", label: "Contact" });
  items.push({ href: "/request-a-quote", label: "Request a Quote" });

  return items;
}

export const footerNavigation = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/request-a-quote", label: "Request a Quote" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const satisfies readonly NavigationItem[];
