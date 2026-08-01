import type {
  BreadcrumbItem,
} from "@/components/ui";
import type {
  BusinessConfig,
  FaqItem,
  PostalAddress,
  Service,
  ServiceArea,
} from "@/types/business";

export type StructuredDataPrimitive = string | number | boolean | null;
export type StructuredDataValue =
  | StructuredDataPrimitive
  | StructuredDataObject
  | readonly StructuredDataValue[];
export interface StructuredDataObject {
  readonly [key: string]: StructuredDataValue;
}

function absoluteUrl(path: string, siteUrl: string) {
  return new URL(path, siteUrl).toString();
}

function createAddress(address: PostalAddress): StructuredDataObject {
  return {
    "@type": "PostalAddress",
    streetAddress: [address.streetAddress, address.addressLine2].filter(Boolean).join(", "),
    addressLocality: address.city,
    addressRegion: address.state,
    postalCode: address.postalCode,
    addressCountry: address.countryCode,
  };
}

function createAreaServed(areas: readonly ServiceArea[]) {
  return areas.map((area) => ({
    "@type": "AdministrativeArea",
    name: area.region ? `${area.name}, ${area.region}` : area.name,
  }));
}

export function createLocalBusinessJsonLd(
  config: BusinessConfig,
): StructuredDataObject | null {
  if (config.contentStatus !== "verified") return null;

  const { contact, identity, integrations, reputation, seo } = config;
  const homeUrl = absoluteUrl("/", seo.siteUrl);
  const areaServed = createAreaServed(config.serviceAreas);
  const sameAs = [
    ...Object.values(config.social),
    integrations.googleBusinessProfileUrl,
  ].filter((url): url is string => Boolean(url));
  const openingHoursSpecification = config.hours
    .filter((entry) => !entry.closed && entry.opens && entry.closes)
    .map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.days.map((day) => day[0].toUpperCase() + day.slice(1)),
      opens: entry.opens as string,
      closes: entry.closes as string,
    }));
  const canPublishRating =
    reputation.averageRating !== undefined &&
    reputation.reviewCount !== undefined &&
    reputation.reviewCount > 0;
  const hasPublicLocation = seo.localBusiness.locationModel !== "service-area";

  return {
    "@context": "https://schema.org",
    "@type": seo.localBusiness.schemaType,
    "@id": `${homeUrl}#business`,
    name: identity.name,
    ...(identity.legalName ? { legalName: identity.legalName } : {}),
    description: identity.shortDescription,
    url: homeUrl,
    telephone: contact.phone,
    email: contact.email,
    logo: absoluteUrl(identity.logo.src, seo.siteUrl),
    ...(seo.socialSharing.image
      ? { image: absoluteUrl(seo.socialSharing.image.src, seo.siteUrl) }
      : {}),
    ...(identity.yearEstablished
      ? { foundingDate: String(identity.yearEstablished) }
      : {}),
    ...(hasPublicLocation && contact.address
      ? { address: createAddress(contact.address) }
      : {}),
    ...(seo.localBusiness.geo
      ? { "geo": { "@type": "GeoCoordinates", ...seo.localBusiness.geo } }
      : {}),
    ...(seo.localBusiness.priceRange
      ? { priceRange: seo.localBusiness.priceRange }
      : {}),
    ...(areaServed.length > 0 ? { areaServed } : {}),
    ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(canPublishRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: reputation.averageRating as number,
            reviewCount: reputation.reviewCount as number,
          },
        }
      : {}),
  };
}

export function createServiceJsonLd(
  service: Service,
  config: BusinessConfig,
): StructuredDataObject | null {
  if (config.contentStatus !== "verified" || service.isPlaceholder) return null;

  const url = absoluteUrl(`/services/${service.slug}`, config.seo.siteUrl);
  const areaServed = createAreaServed(config.serviceAreas);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.longDescription,
    url,
    provider: { "@id": `${absoluteUrl("/", config.seo.siteUrl)}#business` },
    ...(areaServed.length > 0 ? { areaServed } : {}),
    ...(service.image
      ? { image: absoluteUrl(service.image.src, config.seo.siteUrl) }
      : {}),
  };
}

export function createBreadcrumbJsonLd(
  items: readonly BreadcrumbItem[],
  siteUrl: string,
  currentPath: string,
): StructuredDataObject | null {
  if (items.length < 2) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href ?? currentPath, siteUrl),
    })),
  };
}

export function createFaqJsonLd(faqs: readonly FaqItem[]): StructuredDataObject | null {
  if (faqs.length === 0 || faqs.some((faq) => faq.isPlaceholder)) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serializeStructuredData(data: StructuredDataObject) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
