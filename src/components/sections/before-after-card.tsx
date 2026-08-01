import { Badge, Heading, ResponsiveImage } from "@/components/ui";
import type { BeforeAfterImages } from "@/types/business";

export interface BeforeAfterCardProps {
  images: BeforeAfterImages;
  title: string;
  isPlaceholder?: boolean;
}

export function BeforeAfterCard({
  images,
  isPlaceholder = false,
  title,
}: BeforeAfterCardProps) {
  return (
    <figure className="m-0 rounded-card border border-border bg-page p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Heading as="h3" level="h4">
          Before and after
        </Heading>
        {isPlaceholder ? (
          <Badge variant="accent">Placeholder comparison</Badge>
        ) : null}
      </div>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <figure className="m-0">
          <ResponsiveImage
            asset={images.before}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
          <figcaption className="mt-2 font-extrabold">Before</figcaption>
        </figure>
        <figure className="m-0">
          <ResponsiveImage
            asset={images.after}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
          <figcaption className="mt-2 font-extrabold">After</figcaption>
        </figure>
      </div>
      <figcaption className="mt-4 text-sm font-bold text-muted">
        Side-by-side comparison for {title}. The labels provide the comparison
        context without relying on the images alone.
      </figcaption>
    </figure>
  );
}
