import type {
  AnalyticsConfig,
  AnalyticsConsentMode,
  AnalyticsProvider,
} from "@/types/analytics";

const providers = new Set<AnalyticsProvider>([
  "none",
  "plausible",
  "google-analytics",
]);
const consentModes = new Set<AnalyticsConsentMode>(["always", "required"]);
const googleMeasurementIdPattern = /^G-[A-Z0-9]+$/;

function getConsentMode(): AnalyticsConsentMode {
  const value = process.env.ANALYTICS_CONSENT_MODE ?? "required";

  if (!consentModes.has(value as AnalyticsConsentMode)) {
    throw new Error(
      'ANALYTICS_CONSENT_MODE must be either "always" or "required".',
    );
  }

  return value as AnalyticsConsentMode;
}

function isValidScriptSource(value: string) {
  if (value.startsWith("/")) return true;

  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export function getAnalyticsConfig(): AnalyticsConfig {
  const provider = (process.env.ANALYTICS_PROVIDER ?? "none") as AnalyticsProvider;

  if (!providers.has(provider)) {
    throw new Error(
      'ANALYTICS_PROVIDER must be "none", "plausible", or "google-analytics".',
    );
  }

  if (provider === "none") return { provider };

  const consentMode = getConsentMode();

  if (provider === "plausible") {
    const scriptSrc = process.env.PLAUSIBLE_SCRIPT_SRC?.trim();
    if (!scriptSrc || !isValidScriptSource(scriptSrc)) {
      throw new Error(
        "PLAUSIBLE_SCRIPT_SRC must be a root-relative or HTTPS script URL supplied by Plausible.",
      );
    }

    return { provider, consentMode, scriptSrc };
  }

  const measurementId = process.env.GOOGLE_ANALYTICS_MEASUREMENT_ID?.trim();
  if (!measurementId || !googleMeasurementIdPattern.test(measurementId)) {
    throw new Error(
      "GOOGLE_ANALYTICS_MEASUREMENT_ID must be a valid GA4 measurement ID beginning with G-.",
    );
  }

  return { provider, consentMode, measurementId };
}
