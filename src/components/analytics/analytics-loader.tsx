"use client";

import { lazy, Suspense, useEffect, useSyncExternalStore } from "react";

import {
  analyticsConsentCookieName,
  analyticsConsentEventName,
  analyticsEventName,
  conversionEventNames,
} from "@/lib/analytics/events";
import type {
  AnalyticsConfig,
  ConversionEventName,
} from "@/types/analytics";

const GoogleAnalytics = lazy(() =>
  import("./google-analytics").then((module) => ({
    default: module.GoogleAnalytics,
  })),
);
const PlausibleAnalytics = lazy(() =>
  import("./plausible-analytics").then((module) => ({
    default: module.PlausibleAnalytics,
  })),
);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: PlausibleFunction;
  }
}

interface PlausibleFunction {
  (eventName: string): void;
  q?: unknown[][];
}

const plausibleEventLabels: Record<ConversionEventName, string> = {
  phone_click: "Phone Click",
  quote_click: "Quote Click",
  form_submit_success: "Form Submit Success",
  scheduling_click: "Scheduling Click",
  review_platform_click: "Review Platform Click",
};

function hasStoredConsent() {
  return document.cookie
    .split(";")
    .some(
      (cookie) =>
        cookie.trim() === `${analyticsConsentCookieName}=granted`,
    );
}

function subscribeToConsent(onStoreChange: () => void) {
  window.addEventListener(analyticsConsentEventName, onStoreChange);
  return () => window.removeEventListener(analyticsConsentEventName, onStoreChange);
}

function sendEvent(config: Exclude<AnalyticsConfig, { provider: "none" }>, name: ConversionEventName) {
  if (config.provider === "plausible") {
    if (!window.plausible) {
      const plausible: PlausibleFunction = (...args: unknown[]) => {
        plausible.q = plausible.q ?? [];
        plausible.q.push(args);
      };
      window.plausible = plausible;
    }
    window.plausible(plausibleEventLabels[name]);
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = window.gtag ?? ((...args: unknown[]) => window.dataLayer?.push(args));
  window.gtag("event", name);
}

export interface AnalyticsLoaderProps {
  config: Exclude<AnalyticsConfig, { provider: "none" }>;
}

export function AnalyticsLoader({ config }: AnalyticsLoaderProps) {
  const canLoad = useSyncExternalStore(
    subscribeToConsent,
    () => config.consentMode === "always" || hasStoredConsent(),
    () => config.consentMode === "always",
  );

  useEffect(() => {
    if (!canLoad) return;

    const handleConversion = (event: Event) => {
      const conversionEvent = event as CustomEvent<{ name?: string }>;
      const name = conversionEvent.detail?.name;
      if (!name || !conversionEventNames.has(name as ConversionEventName)) return;
      sendEvent(config, name as ConversionEventName);
    };

    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>("[data-analytics-event]");
      const name = element?.dataset.analyticsEvent;
      if (!name || !conversionEventNames.has(name as ConversionEventName)) return;
      sendEvent(config, name as ConversionEventName);
    };

    window.addEventListener(analyticsEventName, handleConversion);
    document.addEventListener("click", handleClick, { capture: true });

    return () => {
      window.removeEventListener(analyticsEventName, handleConversion);
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, [canLoad, config]);

  if (!canLoad) return null;

  return (
    <Suspense fallback={null}>
      {config.provider === "plausible" ? (
        <PlausibleAnalytics scriptSrc={config.scriptSrc} />
      ) : (
        <GoogleAnalytics measurementId={config.measurementId} />
      )}
    </Suspense>
  );
}
