import { Badge, ButtonLink, Container, Heading, ResponsiveImage, Section } from "@/components/ui";
import type { Project } from "@/types/business";

export interface ProjectPreviewProps { enabled: boolean; projects: readonly Project[] }

export function ProjectPreview({ enabled, projects }: ProjectPreviewProps) {
  if (!enabled || projects.length === 0) return null;
  return (
    <Section aria-labelledby="projects-title" tone="muted">
      <Container>
        <Heading id="projects-title">Recent work</Heading>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <article className="overflow-hidden rounded-card border border-border bg-surface shadow-card" key={project.slug}>
              {project.images[0] ? <ResponsiveImage asset={project.images[0]} className="rounded-none shadow-none" sizes="(min-width: 1024px) 33vw, 100vw" /> : null}
              <div className="p-6">
                {project.isPlaceholder ? <Badge variant="accent">Placeholder</Badge> : null}
                <Heading as="h3" className="mt-3" level="h4">{project.title}</Heading>
                <p className="mt-3 text-muted">{project.summary}</p>
              </div>
            </article>
          ))}
        </div>
        <ButtonLink className="mt-8" href="/projects" variant="secondary">View more projects</ButtonLink>
      </Container>
    </Section>
  );
}
