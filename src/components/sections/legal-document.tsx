import { Badge, Container, Heading, Section } from "@/components/ui";
import type { LegalPageContent } from "@/types/business";

export interface LegalDocumentProps { content: LegalPageContent }

export function LegalDocument({ content }: LegalDocumentProps) {
  return (
    <Section tone="page">
      <Container width="content">
        <div className="rounded-card border-2 border-brand-accent bg-surface p-6 shadow-card sm:p-8">
          <Badge variant="accent">Starter legal content</Badge>
          <p className="mt-4 font-extrabold">{content.reviewNotice}</p>
          <p className="mb-0 text-muted">{content.notLegalAdviceNotice}</p>
          <p className="mb-0 mt-3 text-sm font-bold text-muted">{content.lastUpdatedLabel}</p>
        </div>
        <div className="mt-10 grid gap-10">
          {content.sections.map((section) => (
            <section aria-labelledby={`legal-${section.heading.toLowerCase().replaceAll(" ", "-")}`} key={section.heading}>
              <Heading as="h2" id={`legal-${section.heading.toLowerCase().replaceAll(" ", "-")}`} level="h3">{section.heading}</Heading>
              <div className="mt-4 grid gap-4 text-muted">
                {section.paragraphs.map((paragraph) => <p className="mb-0" key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </Section>
  );
}
