export type AnalyticsProvider = "none" | "plausible" | "google-analytics";

export type AnalyticsConsentMode = "always" | "required";

export type ConversionEventName =
  | "phone_click"
  | "quote_click"
  | "form_submit_success"
  | "scheduling_click"
  | "review_platform_click";

export interface DisabledAnalyticsConfig {
  provider: "none";
}

export interface PlausibleAnalyticsConfig {
  provider: "plausible";
  consentMode: AnalyticsConsentMode;
  scriptSrc: string;
}

export interface GoogleAnalyticsConfig {
  provider: "google-analytics";
  consentMode: AnalyticsConsentMode;
  measurementId: string;
}

export type AnalyticsConfig =
  | DisabledAnalyticsConfig
  | PlausibleAnalyticsConfig
  | GoogleAnalyticsConfig;
