import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createSitemap } from "../../src/app/sitemap";
import { businessConfig } from "../../src/content";
import { formatPageTitle, getCanonicalUrl } from "../../src/lib/metadata";
import {
  createBreadcrumbJsonLd,
  createLocalBusinessJsonLd,
  createServiceJsonLd,
  serializeStructuredData,
} from "../../src/lib/structured-data";
import {
  BusinessConfigValidationError,
  validateBusinessConfig,
} from "../../src/lib/validate-business-config";
import type { BusinessConfig } from "../../src/types/business";

describe("business configuration and SEO helpers", () => {
  it("fails clearly when required configuration is invalid", () => {
    const invalid = structuredClone(businessConfig);
    invalid.identity.name = "";

    assert.throws(
      () => validateBusinessConfig(invalid),
      (error) =>
        error instanceof BusinessConfigValidationError &&
        error.issues.includes("identity.name is required."),
    );
  });

  it("rejects unsafe configured links", () => {
    const invalid = structuredClone(businessConfig) as BusinessConfig;
    invalid.callsToAction.primary.href = "javascript:alert(1)";
    invalid.social.facebook = "javascript:alert(1)";

    assert.throws(
      () => validateBusinessConfig(invalid),
      (error) =>
        error instanceof BusinessConfigValidationError &&
        error.issues.includes(
          "callsToAction.primary.href must be a root-relative path or a valid HTTPS, tel, or mailto URL.",
        ) &&
        error.issues.includes("social.facebook must use HTTPS."),
    );
  });

  it("creates canonical URLs and formatted page titles", () => {
    assert.equal(getCanonicalUrl("/services"), "https://example.com/services");
    assert.equal(
      formatPageTitle("Services"),
      "Services | [PLACEHOLDER] Example Home Services",
    );
  });

  it("omits unverified local-business structured data and safely serializes JSON", () => {
    assert.equal(createLocalBusinessJsonLd(businessConfig), null);
    const breadcrumbs = createBreadcrumbJsonLd(
      [{ label: "Home", href: "/" }, { label: "Unsafe </script>" }],
      businessConfig.seo.siteUrl,
      "/unsafe",
    );
    assert.ok(breadcrumbs);
    assert.doesNotMatch(serializeStructuredData(breadcrumbs), /<\/script>/);
  });

  it("emits representative verified structured data without invented optional claims", () => {
    const verifiedConfig = structuredClone(businessConfig) as BusinessConfig;
    verifiedConfig.contentStatus = "verified";
    const service = structuredClone(verifiedConfig.services[0]);
    service.isPlaceholder = false;

    const localBusiness = createLocalBusinessJsonLd(verifiedConfig);
    const serviceData = createServiceJsonLd(service, verifiedConfig);

    assert.equal(localBusiness?.["@type"], "HomeAndConstructionBusiness");
    assert.equal(localBusiness?.address, undefined);
    assert.equal(localBusiness?.aggregateRating, undefined);
    assert.equal(localBusiness?.geo, undefined);
    assert.equal(serviceData?.["@type"], "Service");
    assert.equal(
      serviceData?.url,
      `https://example.com/services/${service.slug}`,
    );
  });

  it("generates only expected routes when a configured site is indexable", () => {
    const indexableConfig = structuredClone(businessConfig) as BusinessConfig;
    indexableConfig.contentStatus = "verified";
    indexableConfig.seo.indexing.allowIndexing = true;
    indexableConfig.seo.siteUrl = "https://configured-client.example/";

    const urls = createSitemap(indexableConfig, true).map((entry) => entry.url);
    assert.deepEqual(urls, [
      "https://configured-client.example/",
      "https://configured-client.example/about",
      "https://configured-client.example/services",
      "https://configured-client.example/contact",
      "https://configured-client.example/services/placeholder-home-repairs",
      "https://configured-client.example/services/placeholder-property-maintenance",
      "https://configured-client.example/services/placeholder-project-support",
    ]);
    assert.equal(createSitemap(indexableConfig, false).length, 0);
  });

  it("rejects the reserved reviews-page flag before a route exists", () => {
    const invalid = structuredClone(businessConfig) as BusinessConfig;
    invalid.features.showReviewsPage = true;

    assert.throws(
      () => validateBusinessConfig(invalid),
      (error) =>
        error instanceof BusinessConfigValidationError &&
        error.issues.some((issue) => issue.includes("does not include a reviews route")),
    );
  });
});
