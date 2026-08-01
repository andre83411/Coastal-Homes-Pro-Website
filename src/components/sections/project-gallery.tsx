import { Badge, Heading, ResponsiveImage } from "@/components/ui";
import type { Project, Service } from "@/types/business";

import { BeforeAfterCard } from "./before-after-card";

export interface ProjectGalleryProps {
  projects: readonly Project[];
  services: readonly Pick<Service, "name" | "slug">[];
}

export function ProjectGallery({ projects, services }: ProjectGalleryProps) {
  if (projects.length === 0) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {projects.map((project) => {
        const service = project.serviceSlug
          ? services.find((item) => item.slug === project.serviceSlug)
          : undefined;
        const [featuredImage, ...supportingImages] = project.images;

        return (
          <article
            className="overflow-hidden rounded-card border border-border bg-surface shadow-card"
            key={project.slug}
          >
            {featuredImage ? (
              <ResponsiveImage
                asset={featuredImage}
                className="rounded-none shadow-none"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            ) : null}
            <div className="p-6 sm:p-8">
              {project.isPlaceholder ? (
                <Badge variant="accent">
                  Placeholder project — not a real customer project
                </Badge>
              ) : null}
              <Heading as="h2" className="mt-4" level="h3">
                {project.title}
              </Heading>
              <p className="mt-4 text-muted">{project.summary}</p>
              <dl className="mt-5 grid gap-2 text-base">
                {project.locationLabel ? (
                  <div className="flex gap-2">
                    <dt className="font-extrabold">Location:</dt>
                    <dd>{project.locationLabel}</dd>
                  </div>
                ) : null}
                {service ? (
                  <div className="flex gap-2">
                    <dt className="font-extrabold">Service:</dt>
                    <dd>{service.name}</dd>
                  </div>
                ) : null}
                {project.completedAt ? (
                  <div className="flex gap-2">
                    <dt className="font-extrabold">Completed:</dt>
                    <dd>
                      <time dateTime={project.completedAt}>{project.completedAt}</time>
                    </dd>
                  </div>
                ) : null}
              </dl>

              {supportingImages.length > 0 ? (
                <div
                  aria-label={`Additional images for ${project.title}`}
                  className="mt-7 grid gap-4 sm:grid-cols-2"
                  role="group"
                >
                  {supportingImages.map((image) => (
                    <ResponsiveImage
                      asset={image}
                      key={image.src}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                  ))}
                </div>
              ) : null}

              {project.beforeAfter ? (
                <div className="mt-7">
                  <BeforeAfterCard
                    images={project.beforeAfter}
                    isPlaceholder={project.isPlaceholder}
                    title={project.title}
                  />
                </div>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
