import type { Metadata } from "next";

import {
  EmptyState,
  FinalCallToAction,
  PageIntro,
  ProjectGallery,
} from "@/components/sections";
import { Container, Section } from "@/components/ui";
import { businessConfig } from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Projects",
  businessConfig.pages.projects.description,
  "/projects",
  { noIndex: !businessConfig.features.showProjects || businessConfig.projects.length === 0 },
);

export default function ProjectsPage() {
  const visibleProjects = businessConfig.features.showProjects ? businessConfig.projects : [];

  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]} content={businessConfig.pages.projects} currentPath="/projects" />
      <Section tone="page">
        <Container>
          {visibleProjects.length === 0 ? (
            <EmptyState actionHref="/contact" actionLabel="Discuss your project" heading="No verified projects published" message={businessConfig.pages.projects.emptyState} />
          ) : (
            <ProjectGallery
              projects={visibleProjects}
              services={businessConfig.services}
            />
          )}
        </Container>
      </Section>
      <FinalCallToAction config={businessConfig} content={businessConfig.homepage.finalCallToAction} />
    </main>
  );
}
