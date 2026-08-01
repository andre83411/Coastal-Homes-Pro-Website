import type { Metadata } from "next";

import { businessConfig } from "@/content";
import { getDeploymentEnvironment } from "@/lib/deployment-environment";
import type { ImageAsset } from "@/types/business";

function isPreviewEnvironment() {
  return getDeploymentEnvironment() !== "production";
}

export function getCanonicalUrl(path = "/") {
  return new URL(path, businessConfig.seo.siteUrl).toString();
}

export function formatPageTitle(title: string) {
  return businessConfig.seo.titleTemplate.replace("%s", title);
}

export function isSiteIndexable() {
  const { indexing } = businessConfig.seo;

  if (businessConfig.contentStatus !== "verified") return false;
  if (!indexing.allowIndexing) return false;
  if (indexing.blockPreviewDeployments && isPreviewEnvironment()) return false;

  return true;
}

function getSocialImage(asset: ImageAsset | undefined) {
  if (!asset) return undefined;

  return {
    url: getCanonicalUrl(asset.src),
    width: asset.width,
    height: asset.height,
    alt: asset.alt,
  };
}

function getRobotsMetadata(noIndex = false): Metadata["robots"] {
  const index = !noIndex && isSiteIndexable();
  const follow = index && businessConfig.seo.indexing.allowFollowing;

  return {
    index,
    follow,
    googleBot: {
      index,
      follow,
      "max-image-preview": index ? "large" : "none",
      "max-snippet": index ? -1 : 0,
      "max-video-preview": index ? -1 : 0,
    },
  };
}

export function createRootMetadata(): Metadata {
  const { identity, seo } = businessConfig;
  const socialImage = getSocialImage(seo.socialSharing.image);
  const icon = identity.favicon ?? identity.logo;

  return {
    metadataBase: new URL(seo.siteUrl),
    title: {
      default: seo.defaultTitle,
      template: seo.titleTemplate,
    },
    description: seo.defaultDescription,
    alternates: { canonical: getCanonicalUrl("/") },
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [{ url: icon.src }],
      shortcut: [icon.src],
    },
    openGraph: {
      type: "website",
      locale: seo.locale,
      url: getCanonicalUrl("/"),
      siteName: identity.name,
      title: seo.socialSharing.title,
      description: seo.socialSharing.description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: seo.socialSharing.title,
      description: seo.socialSharing.description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    robots: getRobotsMetadata(),
  };
}

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
  options?: { noIndex?: boolean; image?: ImageAsset },
): Metadata {
  const canonical = getCanonicalUrl(path);
  const socialImage = getSocialImage(options?.image ?? businessConfig.seo.socialSharing.image);
  const socialTitle = formatPageTitle(title);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description,
      locale: businessConfig.seo.locale,
      siteName: businessConfig.identity.name,
      type: "website",
      url: canonical,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    robots: getRobotsMetadata(options?.noIndex),
  };
}
