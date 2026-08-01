import { Container } from "@/components/ui";
import type { BusinessConfig, HomeTrustItem } from "@/types/business";

export interface TrustBarProps {
  config: Pick<
    BusinessConfig,
    | "credentials"
    | "emergencyServiceAvailable"
    | "features"
    | "financingAvailable"
    | "freeEstimatesAvailable"
    | "reputation"
    | "statistics"
  >;
  items: readonly HomeTrustItem[];
}

export function TrustBar({ config, items }: TrustBarProps) {
  const verifiedItems = [
    config.freeEstimatesAvailable
      ? { title: "Free estimates available", detail: "Contact the business for details." }
      : null,
    config.features.showEmergencyBanner && config.emergencyServiceAvailable
      ? {
          title: "Emergency service available",
          detail: "Call to confirm current coverage and response timing.",
        }
      : null,
    config.features.showFinancing && config.financingAvailable
      ? {
          title: "Financing information available",
          detail: "Ask the business about current options, eligibility, and terms.",
        }
      : null,
    config.credentials.licenseWording
      ? { title: "License information", detail: config.credentials.licenseWording }
      : null,
    config.credentials.insuranceWording
      ? { title: "Insurance information", detail: config.credentials.insuranceWording }
      : null,
    config.credentials.bondingWording
      ? { title: "Bonding information", detail: config.credentials.bondingWording }
      : null,
    config.reputation.averageRating !== undefined && config.reputation.reviewCount !== undefined
      ? {
          title: `${config.reputation.averageRating.toFixed(1)} out of 5`,
          detail: `Based on ${config.reputation.reviewCount} verified review${config.reputation.reviewCount === 1 ? "" : "s"}.`,
        }
      : null,
    ...config.statistics.map((statistic) => ({
      title: statistic.isPlaceholder
        ? `[PLACEHOLDER] ${statistic.value}`
        : statistic.value,
      detail: statistic.label,
    })),
  ].filter((item): item is { title: string; detail: string } => item !== null);

  const visibleItems = verifiedItems.length > 0 ? verifiedItems : items;
  if (visibleItems.length === 0) return null;

  return (
    <aside aria-label="Business highlights" className="border-y border-border bg-inverse-surface text-inverse">
      <Container>
        <ul className="grid list-none gap-px bg-white/15 p-0 sm:grid-cols-3">
          {visibleItems.map((item) => (
            <li className="bg-inverse-surface px-5 py-6 sm:px-7" key={`${item.title}-${item.detail}`}>
              <p className="mb-1 font-extrabold leading-6">{item.title}</p>
              <p className="m-0 text-base leading-6 text-white/80">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </aside>
  );
}
