import { Badge, Container, Heading, Section } from "@/components/ui";
import { JsonLd } from "@/components/seo";
import { businessConfig } from "@/content";
import { createFaqJsonLd } from "@/lib/structured-data";
import type { FaqItem } from "@/types/business";

export interface FaqSectionProps { faqs: readonly FaqItem[] }

export function FaqSection({ faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;
  return (
    <>
      <JsonLd
        data={
          businessConfig.contentStatus === "verified" ? createFaqJsonLd(faqs) : null
        }
      />
      <Section aria-labelledby="faq-title" tone="page">
      <Container width="content">
        <p className="font-extrabold uppercase tracking-[0.12em] text-brand-primary">Frequently asked questions</p>
        <Heading className="mt-2" id="faq-title">Helpful information before you get in touch</Heading>
        <div className="mt-8 divide-y divide-border rounded-card border border-border bg-surface shadow-card">
          {faqs.map((faq) => (
            <details className="group p-5 open:bg-page sm:p-6" key={faq.question}>
              <summary className="cursor-pointer list-none rounded-control pr-8 text-lg font-extrabold marker:hidden focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus focus-visible:ring-offset-2 group-open:text-brand-primary">
                <span>{faq.question}</span><span aria-hidden="true" className="float-right ml-4 text-brand-primary group-open:hidden">+</span><span aria-hidden="true" className="float-right ml-4 hidden text-brand-primary group-open:inline">−</span>
              </summary>
              {faq.isPlaceholder ? <Badge className="mt-4" variant="accent">Placeholder answer</Badge> : null}
              <p className="mb-0 mt-4 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
      </Section>
    </>
  );
}
