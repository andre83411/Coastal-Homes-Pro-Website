import type { MetadataRoute } from "next";

import { businessConfig } from "@/content";
import { getCanonicalUrl, isSiteIndexable } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  const canIndex = isSiteIndexable();

  return {
    rules: canIndex
      ? {
          userAgent: "*",
          allow: "/",
          disallow: ["/contact/thank-you", "/style-guide"],
        }
      : {
          userAgent: "*",
          disallow: "/",
        },
    ...(canIndex ? { sitemap: getCanonicalUrl("/sitemap.xml") } : {}),
    host: businessConfig.seo.siteUrl,
  };
}
