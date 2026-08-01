import type { MetadataRoute } from "next";

import { businessConfig } from "@/content";

function getImageType(src: string) {
  if (src.endsWith(".svg")) return "image/svg+xml";
  if (src.endsWith(".png")) return "image/png";
  if (src.endsWith(".webp")) return "image/webp";
  if (src.endsWith(".avif")) return "image/avif";
  return undefined;
}

export default function manifest(): MetadataRoute.Manifest {
  const icon = businessConfig.identity.favicon ?? businessConfig.identity.logo;

  return {
    name: businessConfig.identity.name,
    short_name: businessConfig.identity.name,
    description: businessConfig.identity.shortDescription,
    start_url: "/",
    display: "standalone",
    background_color: businessConfig.branding.backgrounds.page,
    theme_color: businessConfig.branding.primaryColor,
    icons: [
      {
        src: icon.src,
        sizes: `${icon.width}x${icon.height}`,
        type: getImageType(icon.src),
        purpose: "any",
      },
    ],
  };
}
