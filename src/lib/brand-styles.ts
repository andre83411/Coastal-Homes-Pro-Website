import type { CSSProperties } from "react";

import type { BrandingConfig } from "@/types/business";

type BrandStyleProperties = CSSProperties & Record<`--${string}`, string>;

export function getBrandStyleProperties(
  branding: BrandingConfig,
): BrandStyleProperties {
  return {
    "--brand-primary": branding.primaryColor,
    "--brand-secondary": branding.secondaryColor,
    "--brand-accent": branding.accentColor,
    "--surface-page": branding.backgrounds.page,
    "--surface-default": branding.backgrounds.surface,
    "--surface-muted": branding.backgrounds.muted,
    "--surface-inverse": branding.backgrounds.inverse,
    "--text-primary": branding.text.primary,
    "--text-muted": branding.text.muted,
    "--text-inverse": branding.text.inverse,
    "--text-link": branding.text.link,
    ...(branding.headingFont
      ? { "--font-heading-family": branding.headingFont }
      : {}),
    ...(branding.bodyFont ? { "--font-body-family": branding.bodyFont } : {}),
  };
}
