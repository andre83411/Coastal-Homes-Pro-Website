import Image from "next/image";
import Link from "next/link";

import { ButtonLink, Container } from "@/components/ui";
import type { BusinessConfig } from "@/types/business";
import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";
import { getPrimaryNavigation } from "./navigation";

export interface SiteHeaderProps {
  config: BusinessConfig;
}

export function SiteHeader({ config }: SiteHeaderProps) {
  const navigation = getPrimaryNavigation(config);
  const quoteHref = config.callsToAction.primary.href;
  const quoteLabel = config.callsToAction.primary.label;

  return (
    <header className="coastal-glass sticky top-0 z-40 border-b border-border shadow-sm">
      <Container className="flex min-h-20 items-center justify-between gap-4 py-3">
        <Link
          aria-label={`${config.identity.name} home`}
          className="inline-flex min-h-12 min-w-0 items-center rounded-control focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
          href="/"
        >
          <Image
            alt={config.identity.logo.alt}
            className="h-12 w-auto max-w-[13rem] object-contain object-left sm:h-14 sm:max-w-[16rem]"
            height={config.identity.logo.height}
            src={config.identity.logo.src}
            width={config.identity.logo.width}
          />
        </Link>

        <DesktopNavigation items={navigation} />

        <div className="hidden items-center gap-3 lg:flex">
          <a
            className="inline-flex min-h-12 items-center rounded-control px-2 text-base font-extrabold text-body no-underline hover:text-brand-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus xl:px-3"
            href={`tel:${config.contact.phone}`}
            data-analytics-event="phone_click"
          >
            {config.contact.phoneDisplay}
          </a>
          <ButtonLink analyticsEvent="quote_click" href={quoteHref}>{quoteLabel}</ButtonLink>
        </div>

        <MobileNavigation
          businessName={config.identity.name}
          items={navigation}
          phone={config.contact.phone}
          phoneDisplay={config.contact.phoneDisplay}
          quoteHref={quoteHref}
          quoteLabel={quoteLabel}
        />
      </Container>
    </header>
  );
}
