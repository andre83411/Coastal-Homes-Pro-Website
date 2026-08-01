import Link from "next/link";

import { Container } from "@/components/ui";
import type { BusinessConfig } from "@/types/business";

export interface MobileConversionBarProps {
  config: BusinessConfig;
}

export function MobileConversionBar({ config }: MobileConversionBarProps) {
  return (
    <nav
      aria-label="Quick contact actions"
      className="coastal-surface border-b border-border py-2.5 lg:hidden"
    >
      <Container className="grid grid-cols-2 gap-3">
        <a
          aria-label={`Call ${config.identity.name} at ${config.contact.phoneDisplay}`}
          className="inline-flex min-h-12 items-center justify-center rounded-control border-2 border-brand-primary bg-surface px-4 py-2.5 text-center text-base font-bold text-brand-primary no-underline hover:bg-brand-primary hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
          href={`tel:${config.contact.phone}`}
          data-analytics-event="phone_click"
        >
          Call
        </a>
        <Link
          aria-label={`${config.callsToAction.primary.label} from ${config.identity.name}`}
          className="inline-flex min-h-12 items-center justify-center rounded-control border-2 border-brand-primary bg-brand-primary px-4 py-2.5 text-center text-base font-bold text-white no-underline hover:border-brand-secondary hover:bg-brand-secondary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
          href={config.callsToAction.primary.href}
          data-analytics-event="quote_click"
        >
          {config.callsToAction.primary.label}
        </Link>
      </Container>
    </nav>
  );
}
