import { Badge, ButtonLink, Container, Heading, Section } from "@/components/ui";
import type { BusinessConfig, HomeCallToActionContent } from "@/types/business";

export interface FinalCallToActionProps {
  config: Pick<BusinessConfig, "callsToAction" | "contact">;
  content: HomeCallToActionContent;
}

export function FinalCallToAction({ config, content }: FinalCallToActionProps) {
  return (
    <Section aria-labelledby="final-cta-title" tone="inverse" spacing="spacious">
      <Container className="text-center" width="content">
        {content.isPlaceholder ? <Badge variant="inverse">Placeholder content</Badge> : null}
        {content.accent ? (
          <p className="font-script mt-5 text-4xl leading-none text-brand-accent sm:text-5xl">
            {content.accent}
          </p>
        ) : null}
        <Heading className={content.accent ? "mt-3 text-inverse" : "mt-5 text-inverse"} id="final-cta-title">{content.heading}</Heading>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{content.description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink analyticsEvent="quote_click" className="w-full sm:w-auto" href={config.callsToAction.primary.href} size="large">{config.callsToAction.primary.label}</ButtonLink>
          <ButtonLink analyticsEvent="phone_click" className="w-full border-white bg-transparent text-white hover:border-white hover:bg-white hover:text-brand-secondary sm:w-auto" href={`tel:${config.contact.phone}`} size="large" variant="secondary">Call {config.contact.phoneDisplay}</ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
