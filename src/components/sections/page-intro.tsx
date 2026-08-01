import { StructuredBreadcrumbs } from "@/components/seo";
import { Badge, Container, Heading, Section } from "@/components/ui";
import type { BreadcrumbItem } from "@/components/ui";
import type { PageContent } from "@/types/business";

export interface PageIntroProps {
  breadcrumbs: readonly BreadcrumbItem[];
  content: PageContent;
  currentPath: string;
}

export function PageIntro({ breadcrumbs, content, currentPath }: PageIntroProps) {
  return (
    <Section tone="surface" spacing="compact">
      <Container>
        <StructuredBreadcrumbs currentPath={currentPath} items={breadcrumbs} />
        <div className="mt-7 max-w-4xl">
          {content.isPlaceholder ? <Badge variant="accent">Placeholder content</Badge> : null}
          <p className="mt-5 font-extrabold uppercase tracking-[0.12em] text-brand-primary">
            {content.eyebrow}
          </p>
          <Heading as="h1" className="mt-2" level="h1">
            {content.heading}
          </Heading>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
            {content.description}
          </p>
        </div>
      </Container>
    </Section>
  );
}
