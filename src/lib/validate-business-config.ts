import type { BusinessConfig, ImageAsset } from "@/types/business";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const E164_PHONE_PATTERN = /^\+[1-9]\d{7,14}$/;
const HEX_COLOR_PATTERN = /^#[\da-f]{6}$/i;
const TIME_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LOCAL_IMAGE_PATTERN = /^\/images\/(?:brand|services|projects|team)\/[a-z0-9][a-z0-9._-]*$/;
const LOCAL_BUSINESS_SCHEMA_TYPES = new Set([
  "LocalBusiness",
  "HomeAndConstructionBusiness",
  "Electrician",
  "GeneralContractor",
  "HVACBusiness",
  "HousePainter",
  "Locksmith",
  "MovingCompany",
  "Plumber",
  "RoofingContractor",
]);

export class BusinessConfigValidationError extends Error {
  constructor(public readonly issues: readonly string[]) {
    super(
      `Invalid business configuration:\n${issues.map((issue) => `- ${issue}`).join("\n")}`,
    );
    this.name = "BusinessConfigValidationError";
  }
}

function requireText(value: string, path: string, issues: string[]) {
  if (value.trim().length === 0) {
    issues.push(`${path} is required.`);
  }
}

function validateUrl(value: string | undefined, path: string, issues: string[]) {
  if (!value) return;

  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.hostname !== "localhost") {
      issues.push(`${path} must use HTTPS.`);
    }
  } catch {
    issues.push(`${path} must be a valid absolute URL.`);
  }
}

function validateActionHref(value: string, path: string, issues: string[]) {
  if (value.startsWith("/") && !value.startsWith("//")) return;
  if (value.startsWith("tel:") && E164_PHONE_PATTERN.test(value.slice(4))) return;
  if (value.startsWith("mailto:") && EMAIL_PATTERN.test(value.slice(7))) return;

  try {
    if (new URL(value).protocol === "https:") return;
  } catch {
    // Report the common actionable error below.
  }

  issues.push(`${path} must be a root-relative path or a valid HTTPS, tel, or mailto URL.`);
}

function validateImage(image: ImageAsset, path: string, issues: string[]) {
  requireText(image.src, `${path}.src`, issues);

  if (!LOCAL_IMAGE_PATTERN.test(image.src)) {
    issues.push(
      `${path}.src must be a descriptive lowercase file path under public/images/brand, services, projects, or team.`,
    );
  }

  if (image.decorative && image.alt !== "") {
    issues.push(`${path}.alt must be empty when the image is decorative.`);
  }

  if (!image.decorative && image.alt.trim().length === 0) {
    issues.push(`${path}.alt is required for an informative image.`);
  }

  if (!Number.isInteger(image.width) || image.width <= 0) {
    issues.push(`${path}.width must be a positive integer.`);
  }

  if (!Number.isInteger(image.height) || image.height <= 0) {
    issues.push(`${path}.height must be a positive integer.`);
  }

  if (
    image.focalPoint &&
    (image.focalPoint.x < 0 ||
      image.focalPoint.x > 100 ||
      image.focalPoint.y < 0 ||
      image.focalPoint.y > 100)
  ) {
    issues.push(`${path}.focalPoint values must be between 0 and 100.`);
  }
}

function validateConfiguredImages(config: BusinessConfig, issues: string[]) {
  validateImage(config.identity.logo, "identity.logo", issues);
  if (config.identity.alternateLogo) {
    validateImage(config.identity.alternateLogo, "identity.alternateLogo", issues);
  }
  if (config.identity.favicon) {
    validateImage(config.identity.favicon, "identity.favicon", issues);
  }
  if (config.identity.owner?.image) {
    validateImage(config.identity.owner.image, "identity.owner.image", issues);
  }
  config.identity.team.forEach((member, index) => {
    if (member.image) validateImage(member.image, `identity.team[${index}].image`, issues);
  });
  config.services.forEach((service, index) => {
    if (service.image) validateImage(service.image, `services[${index}].image`, issues);
  });
  config.projects.forEach((project, projectIndex) => {
    project.images.forEach((image, imageIndex) => {
      validateImage(image, `projects[${projectIndex}].images[${imageIndex}]`, issues);
    });
    if (project.beforeAfter) {
      validateImage(
        project.beforeAfter.before,
        `projects[${projectIndex}].beforeAfter.before`,
        issues,
      );
      validateImage(
        project.beforeAfter.after,
        `projects[${projectIndex}].beforeAfter.after`,
        issues,
      );
    }
  });
  if (config.homepage.hero.image) {
    validateImage(config.homepage.hero.image, "homepage.hero.image", issues);
  }
  if (config.pages.about.image) {
    validateImage(config.pages.about.image, "pages.about.image", issues);
  }
  if (config.seo.socialSharing.image) {
    validateImage(config.seo.socialSharing.image, "seo.socialSharing.image", issues);
  }
}

function validateEnabledSections(config: BusinessConfig, issues: string[]) {
  const checks = [
    [config.features.showProjects, config.projects.length, "projects"],
    [config.features.showTestimonials, config.testimonials.length, "testimonials"],
    [config.features.showServiceAreas, config.serviceAreas.length, "service areas"],
  ] as const;

  for (const [enabled, count, section] of checks) {
    if (enabled && count === 0) {
      issues.push(`The ${section} feature is enabled but its content array is empty.`);
    }
  }

  if (config.features.showEmergencyBanner && !config.emergencyServiceAvailable) {
    issues.push(
      "The emergency banner cannot be enabled when emergency service is unavailable.",
    );
  }

  if (config.features.showFinancing && !config.financingAvailable) {
    issues.push("The financing section cannot be enabled when financing is unavailable.");
  }

  if (config.features.showScheduling && !config.integrations.schedulingUrl) {
    issues.push("The scheduling section requires integrations.schedulingUrl.");
  }

  if (config.features.showAnnouncementBar && !config.announcement?.trim()) {
    issues.push("The announcement bar requires announcement content.");
  }

  if (config.features.showReviewsPage) {
    issues.push(
      "The reusable base does not include a reviews route. Keep features.showReviewsPage false until a reviewed route is implemented.",
    );
  }
}

export function validateBusinessConfig<T extends BusinessConfig>(config: T): T {
  const issues: string[] = [];

  requireText(config.identity.name, "identity.name", issues);
  requireText(config.identity.tagline, "identity.tagline", issues);
  requireText(config.identity.shortDescription, "identity.shortDescription", issues);
  requireText(config.identity.longDescription, "identity.longDescription", issues);
  validateConfiguredImages(config, issues);

  requireText(config.contact.phone, "contact.phone", issues);
  requireText(config.contact.phoneDisplay, "contact.phoneDisplay", issues);
  requireText(config.contact.email, "contact.email", issues);
  requireText(config.contact.websiteUrl, "contact.websiteUrl", issues);

  if (!E164_PHONE_PATTERN.test(config.contact.phone)) {
    issues.push("contact.phone must use E.164 format, for example +12025550123.");
  }

  if (!EMAIL_PATTERN.test(config.contact.email)) {
    issues.push("contact.email must be a valid email address.");
  }

  validateUrl(config.contact.websiteUrl, "contact.websiteUrl", issues);

  if (config.hours.length === 0) {
    issues.push("At least one business-hours entry is required.");
  }

  config.hours.forEach((entry, index) => {
    if (entry.days.length === 0) {
      issues.push(`hours[${index}].days must contain at least one day.`);
    }

    if (!entry.closed) {
      if (!entry.opens || !TIME_PATTERN.test(entry.opens)) {
        issues.push(`hours[${index}].opens must use 24-hour HH:mm format.`);
      }
      if (!entry.closes || !TIME_PATTERN.test(entry.closes)) {
        issues.push(`hours[${index}].closes must use 24-hour HH:mm format.`);
      }
    }
  });

  if (config.services.length === 0) {
    issues.push("At least one service is required.");
  }

  const serviceSlugs = new Set<string>();
  const enabledServiceSlugs = new Set<string>();
  config.services.forEach((service, index) => {
    requireText(service.category, `services[${index}].category`, issues);
    requireText(service.name, `services[${index}].name`, issues);
    requireText(service.shortDescription, `services[${index}].shortDescription`, issues);
    requireText(service.longDescription, `services[${index}].longDescription`, issues);

    if (!SLUG_PATTERN.test(service.slug)) {
      issues.push(`services[${index}].slug must be a lowercase, hyphenated slug.`);
    }
    if (serviceSlugs.has(service.slug)) {
      issues.push(`Service slug "${service.slug}" is duplicated.`);
    }
    serviceSlugs.add(service.slug);
    if (service.enabled) enabledServiceSlugs.add(service.slug);
  });

  if (enabledServiceSlugs.size === 0) {
    issues.push("At least one service must be enabled.");
  }

  for (const slug of config.featuredServiceSlugs) {
    if (!enabledServiceSlugs.has(slug)) {
      issues.push(`Featured service slug "${slug}" does not match an enabled service.`);
    }
  }

  config.faqs.forEach((faq, index) => {
    requireText(faq.question, `faqs[${index}].question`, issues);
    requireText(faq.answer, `faqs[${index}].answer`, issues);
    faq.serviceSlugs?.forEach((slug) => {
      if (!serviceSlugs.has(slug)) {
        issues.push(`faqs[${index}].serviceSlugs contains unknown service "${slug}".`);
      }
    });
  });

  requireText(config.homepage.hero.eyebrow, "homepage.hero.eyebrow", issues);
  requireText(config.homepage.hero.heading, "homepage.hero.heading", issues);
  requireText(config.homepage.hero.description, "homepage.hero.description", issues);
  requireText(
    config.homepage.hero.serviceAreaLabel,
    "homepage.hero.serviceAreaLabel",
    issues,
  );

  const pageEntries = Object.entries(config.pages);
  pageEntries.forEach(([key, page]) => {
    requireText(page.eyebrow, `pages.${key}.eyebrow`, issues);
    requireText(page.heading, `pages.${key}.heading`, issues);
    requireText(page.description, `pages.${key}.description`, issues);
  });

  for (const [key, page] of Object.entries(config.legal)) {
    requireText(page.heading, `legal.${key}.heading`, issues);
    requireText(page.reviewNotice, `legal.${key}.reviewNotice`, issues);
    requireText(page.notLegalAdviceNotice, `legal.${key}.notLegalAdviceNotice`, issues);
    if (page.sections.length === 0) {
      issues.push(`legal.${key}.sections must contain at least one section.`);
    }
  }
  if (config.homepage.benefits.length === 0) {
    issues.push("homepage.benefits must contain at least one item.");
  }
  if (config.homepage.processSteps.length === 0) {
    issues.push("homepage.processSteps must contain at least one item.");
  }
  requireText(
    config.homepage.finalCallToAction.heading,
    "homepage.finalCallToAction.heading",
    issues,
  );
  requireText(
    config.homepage.finalCallToAction.description,
    "homepage.finalCallToAction.description",
    issues,
  );

  const colors = {
    "branding.primaryColor": config.branding.primaryColor,
    "branding.secondaryColor": config.branding.secondaryColor,
    "branding.accentColor": config.branding.accentColor,
    "branding.backgrounds.page": config.branding.backgrounds.page,
    "branding.backgrounds.surface": config.branding.backgrounds.surface,
    "branding.backgrounds.muted": config.branding.backgrounds.muted,
    "branding.backgrounds.inverse": config.branding.backgrounds.inverse,
    "branding.text.primary": config.branding.text.primary,
    "branding.text.muted": config.branding.text.muted,
    "branding.text.inverse": config.branding.text.inverse,
    "branding.text.link": config.branding.text.link,
  };

  for (const [path, color] of Object.entries(colors)) {
    if (!HEX_COLOR_PATTERN.test(color)) {
      issues.push(`${path} must be a six-digit hexadecimal color.`);
    }
  }

  requireText(config.callsToAction.primary.label, "callsToAction.primary.label", issues);
  requireText(config.callsToAction.primary.href, "callsToAction.primary.href", issues);
  validateActionHref(config.callsToAction.primary.href, "callsToAction.primary.href", issues);
  if (config.callsToAction.secondary) {
    requireText(config.callsToAction.secondary.label, "callsToAction.secondary.label", issues);
    requireText(config.callsToAction.secondary.href, "callsToAction.secondary.href", issues);
    validateActionHref(
      config.callsToAction.secondary.href,
      "callsToAction.secondary.href",
      issues,
    );
  }

  const { averageRating, reviewCount } = config.reputation;
  if ((averageRating === undefined) !== (reviewCount === undefined)) {
    issues.push("reputation.averageRating and reputation.reviewCount must be provided together.");
  }
  if (averageRating !== undefined && (averageRating < 0 || averageRating > 5)) {
    issues.push("reputation.averageRating must be between 0 and 5.");
  }
  if (reviewCount !== undefined && (!Number.isInteger(reviewCount) || reviewCount < 0)) {
    issues.push("reputation.reviewCount must be a non-negative integer.");
  }

  validateUrl(config.reputation.reviewPlatformUrl, "reputation.reviewPlatformUrl", issues);
  Object.entries(config.social).forEach(([platform, url]) => {
    validateUrl(url, `social.${platform}`, issues);
  });
  config.testimonials.forEach((testimonial, index) => {
    validateUrl(testimonial.sourceUrl, `testimonials[${index}].sourceUrl`, issues);
  });
  validateUrl(config.integrations.formEndpoint, "integrations.formEndpoint", issues);
  validateUrl(config.integrations.schedulingUrl, "integrations.schedulingUrl", issues);
  validateUrl(config.integrations.mapEmbedUrl, "integrations.mapEmbedUrl", issues);
  validateUrl(
    config.integrations.googleBusinessProfileUrl,
    "integrations.googleBusinessProfileUrl",
    issues,
  );

  requireText(config.seo.siteUrl, "seo.siteUrl", issues);
  requireText(config.seo.defaultTitle, "seo.defaultTitle", issues);
  requireText(config.seo.titleTemplate, "seo.titleTemplate", issues);
  requireText(config.seo.defaultDescription, "seo.defaultDescription", issues);
  requireText(config.seo.locale, "seo.locale", issues);
  validateUrl(config.seo.siteUrl, "seo.siteUrl", issues);

  if (!config.seo.titleTemplate.includes("%s")) {
    issues.push('seo.titleTemplate must contain the "%s" page-title token.');
  }

  if (!LOCAL_BUSINESS_SCHEMA_TYPES.has(config.seo.localBusiness.schemaType)) {
    issues.push("seo.localBusiness.schemaType must be a supported Schema.org LocalBusiness type.");
  }

  if (
    config.seo.localBusiness.locationModel !== "service-area" &&
    !config.contact.address
  ) {
    issues.push(
      "contact.address is required for storefront and hybrid local-business structured data.",
    );
  }

  const { geo, priceRange } = config.seo.localBusiness;
  if (geo && (geo.latitude < -90 || geo.latitude > 90)) {
    issues.push("seo.localBusiness.geo.latitude must be between -90 and 90.");
  }
  if (geo && (geo.longitude < -180 || geo.longitude > 180)) {
    issues.push("seo.localBusiness.geo.longitude must be between -180 and 180.");
  }
  if (priceRange !== undefined && priceRange.trim().length === 0) {
    issues.push("seo.localBusiness.priceRange must be omitted or contain verified text.");
  }

  validateEnabledSections(config, issues);

  if (issues.length > 0) {
    throw new BusinessConfigValidationError(issues);
  }

  return config;
}
