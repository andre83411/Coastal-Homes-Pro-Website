import { Badge, Container, Heading, Section } from "@/components/ui";
import type { HomeProcessStep } from "@/types/business";

export interface ProcessStepsProps { steps: readonly HomeProcessStep[] }

export function ProcessSteps({ steps }: ProcessStepsProps) {
  if (steps.length === 0) return null;
  return (
    <Section aria-labelledby="process-title" tone="surface">
      <Container>
        <div className="max-w-3xl">
          <p className="font-extrabold uppercase tracking-[0.12em] text-brand-primary">What to expect</p>
          <Heading className="mt-2" id="process-title">A simple path from request to service</Heading>
        </div>
        <ol className="mt-10 grid list-none gap-7 p-0 md:grid-cols-3">
          {steps.map((step, index) => (
            <li className="relative border-l-4 border-brand-primary pl-6" key={step.title}>
              <span className="text-sm font-extrabold uppercase tracking-wider text-brand-primary">Step {index + 1}</span>
              {step.isPlaceholder ? <Badge className="ml-3" variant="accent">Placeholder</Badge> : null}
              <Heading as="h3" className="mt-3" level="h4">{step.title}</Heading>
              <p className="mt-3 text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
