import { Badge, ButtonLink, Container, Heading, ResponsiveImage } from "@/components/ui";
import type { BusinessConfig, HomeHeroContent } from "@/types/business";

export interface HeroProps {
  content: HomeHeroContent;
  config: Pick<BusinessConfig, "callsToAction" | "contact">;
}

export function Hero({ content, config }: HeroProps) {
  return (
    <section className="coastal-hero overflow-hidden" aria-labelledby="home-hero-title">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(28rem,0.9fr)] lg:gap-14 lg:py-20">
        <div className="max-w-3xl">
          {content.isPlaceholder ? <Badge variant="accent">Placeholder content</Badge> : null}
          <p className="mt-5 text-sm font-extrabold uppercase tracking-[0.12em] text-brand-primary sm:text-base">
            {content.eyebrow}
          </p>
          <Heading as="h1" className="mt-3" id="home-hero-title" level="display">
            {content.heading}
          </Heading>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
            {content.description}
          </p>
          <p className="mt-5 flex items-start gap-3 font-bold text-body">
            <span aria-hidden="true" className="mt-1 text-brand-primary">●</span>
            <span>{content.serviceAreaLabel}</span>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink analyticsEvent="quote_click" className="w-full sm:w-auto" href={config.callsToAction.primary.href} size="large">
              {config.callsToAction.primary.label}
            </ButtonLink>
            <ButtonLink
              analyticsEvent="phone_click"
              className="w-full sm:w-auto"
              href={`tel:${config.contact.phone}`}
              size="large"
              variant="secondary"
            >
              Call {config.contact.phoneDisplay}
            </ButtonLink>
          </div>
        </div>

        {content.image ? (
          <div className="relative">
            <ResponsiveImage
              asset={content.image}
              className="aspect-[4/3] min-h-[18rem] lg:aspect-[16/13]"
              imageClassName="object-cover"
              priority
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
            />
            {content.image.isPlaceholder ? (
              <span className="absolute bottom-3 left-3 rounded-control bg-inverse-surface px-3 py-1.5 text-sm font-bold text-inverse shadow-raised">
                Placeholder image — replace before launch
              </span>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
