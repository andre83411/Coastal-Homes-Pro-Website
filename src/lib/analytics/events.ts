import type { ConversionEventName } from "@/types/analytics";

export const analyticsEventName = "local-business:conversion";
export const analyticsConsentEventName = "local-business:analytics-consent";
export const analyticsConsentCookieName = "analytics_consent";

export const conversionEventNames = new Set<ConversionEventName>([
  "phone_click",
  "quote_click",
  "form_submit_success",
  "scheduling_click",
  "review_platform_click",
]);

export function emitConversionEvent(name: ConversionEventName) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(analyticsEventName, {
      detail: { name },
    }),
  );
}
