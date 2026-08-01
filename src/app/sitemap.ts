import type { MetadataRoute } from "next";

import { businessConfig } from "@/content";
import { isSiteIndexable } from "@/lib/metadata";
import type { BusinessConfig } from "@/types/business";

export function createSitemap(
  config: BusinessConfig,
  indexable: boolean,
): MetadataRoute.Sitemap {
  if (!indexable) return [];

  const getUrl = (path: string) => new URL(path, config.seo.siteUrl).toString();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: getUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: getUrl("/about"), changeFrequency: "yearly", priority: 0.6 },
    { url: getUrl("/services"), changeFrequency: "monthly", priority: 0.9 },
    { url: getUrl("/contact"), changeFrequency: "yearly", priority: 0.8 },
    { url: getUrl("/request-a-quote"), changeFrequency: "yearly", priority: 0.9 },
  ];

  if (config.features.showProjects && config.projects.length > 0) {
    staticRoutes.push({
      url: getUrl("/projects"),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  if (
    config.features.showServiceAreas &&
    config.serviceAreas.length > 0
  ) {
    staticRoutes.push({
      url: getUrl("/service-areas"),
      changeFrequency: "yearly",
      priority: 0.7,
    });
  }

  const serviceRoutes: MetadataRoute.Sitemap = config.services
    .filter((service) => service.enabled)
    .map((service) => ({
      url: getUrl(`/services/${service.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    }));

  return [...staticRoutes, ...serviceRoutes];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return createSitemap(businessConfig, isSiteIndexable());
}
