import Image from "next/image";
import Link from "next/link";

import { Container, Heading } from "@/components/ui";
import type { BusinessConfig, BusinessHours, DayOfWeek } from "@/types/business";
import { footerNavigation } from "./navigation";

export interface SiteFooterProps {
  config: BusinessConfig;
}

const dayLabels: Record<DayOfWeek, string> = {
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thu",
  friday: "Fri",
  saturday: "Sat",
  sunday: "Sun",
};

const socialLabels = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  nextdoor: "Nextdoor",
} as const;

function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const hour = hours % 12 || 12;
  return `${hour}:${String(minutes).padStart(2, "0")} ${period}`;
}

function formatDays(hours: BusinessHours) {
  const labels = hours.days.map((day) => dayLabels[day]);
  if (labels.length === 1) return labels[0];
  return `${labels[0]}–${labels.at(-1)}`;
}

export function SiteFooter({ config }: SiteFooterProps) {
  const serviceAreaSummary = config.serviceAreas.map((area) => area.name).join(", ");
  const credentials = [
    config.credentials.licenseWording,
    config.credentials.insuranceWording,
    config.credentials.bondingWording,
  ].filter((value): value is string => Boolean(value?.trim()));
  const socialLinks = Object.entries(config.social).filter(
    (entry): entry is [keyof typeof socialLabels, string] => Boolean(entry[1]),
  );

  return (
    <footer className="bg-inverse-surface text-inverse">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <Link
              aria-label={`${config.identity.name} home`}
              className="inline-flex min-h-12 rounded-control bg-white p-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
              href="/"
            >
              <Image
                alt={config.identity.logo.alt}
                className="h-14 w-auto max-w-[17rem] object-contain"
                height={config.identity.logo.height}
                src={config.identity.logo.src}
                width={config.identity.logo.width}
              />
            </Link>
            <p className="mt-5 text-lg font-extrabold text-white">
              {config.identity.name}
            </p>
            <p className="mt-3 max-w-sm text-base leading-7 text-slate-300 sm:text-lg">
              {config.identity.shortDescription}
            </p>
          </div>

          <div>
            <Heading className="text-white" level="h4" as="h2">
              Contact
            </Heading>
            <address className="mt-5 grid gap-3 text-base not-italic sm:text-lg">
              <a
                className="inline-flex min-h-11 w-fit items-center rounded-sm font-bold text-white underline decoration-2 underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
                href={`tel:${config.contact.phone}`}
                data-analytics-event="phone_click"
              >
                {config.contact.phoneDisplay}
              </a>
              <a
                className="inline-flex min-h-11 w-fit items-center break-all rounded-sm font-bold text-white underline decoration-2 underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
                href={`mailto:${config.contact.email}`}
              >
                {config.contact.email}
              </a>
              {config.contact.address ? (
                <p className="mb-0 leading-7 text-slate-300">
                  {config.contact.address.streetAddress}
                  {config.contact.address.addressLine2 ? (
                    <>
                      <br />
                      {config.contact.address.addressLine2}
                    </>
                  ) : null}
                  <br />
                  {config.contact.address.city}, {config.contact.address.state}{" "}
                  {config.contact.address.postalCode}
                </p>
              ) : null}
            </address>

            {config.integrations.googleBusinessProfileUrl ? (
              <a
                className="mt-4 inline-flex min-h-11 items-center rounded-sm font-bold text-white underline decoration-2 underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
                href={config.integrations.googleBusinessProfileUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Google Business Profile
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
          </div>

          <div>
            <Heading className="text-white" level="h4" as="h2">
              Hours
            </Heading>
            <dl className="mt-5 grid gap-3 text-base sm:text-lg">
              {config.hours.map((hours) => (
                <div className="flex justify-between gap-4" key={hours.days.join("-")}>
                  <dt className="font-bold text-white">{formatDays(hours)}</dt>
                  <dd className="text-right text-slate-300">
                    {hours.closed || !hours.opens || !hours.closes
                      ? "Closed"
                      : `${formatTime(hours.opens)}–${formatTime(hours.closes)}`}
                  </dd>
                </div>
              ))}
            </dl>

            {serviceAreaSummary ? (
              <div className="mt-8">
                <Heading className="text-white" level="h4" as="h2">
                  Service area
                </Heading>
                <p className="mb-0 mt-4 text-base leading-7 text-slate-300 sm:text-lg">
                  {serviceAreaSummary}
                </p>
              </div>
            ) : null}
          </div>

          <div>
            <Heading className="text-white" level="h4" as="h2">
              Explore
            </Heading>
            <nav aria-label="Footer navigation" className="mt-5">
              <ul className="grid gap-2">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="inline-flex min-h-11 items-center rounded-sm font-bold text-white underline decoration-2 underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {socialLinks.length > 0 ? (
              <nav aria-label="Social media" className="mt-7">
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {socialLinks.map(([platform, href]) => (
                    <li key={platform}>
                      <a
                        className="inline-flex min-h-11 items-center rounded-sm font-bold text-white underline decoration-2 underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus"
                        href={href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {socialLabels[platform]}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
        </div>

        {credentials.length > 0 ? (
          <div className="mt-10 border-t border-white/20 pt-6">
            {credentials.map((credential) => (
              <p className="mb-2 text-sm leading-6 text-slate-300" key={credential}>
                {credential}
              </p>
            ))}
          </div>
        ) : null}

        <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 text-sm leading-6 text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p className="mb-0">
            © {new Date().getFullYear()} {config.identity.legalName ?? config.identity.name}.
            All rights reserved.
          </p>
          <p className="mb-0">Website content must be verified before publication.</p>
        </div>
      </Container>
    </footer>
  );
}
