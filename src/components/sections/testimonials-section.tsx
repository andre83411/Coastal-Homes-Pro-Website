import { Badge, ButtonLink, Container, Heading, Section } from "@/components/ui";
import type { ReputationConfig, Testimonial } from "@/types/business";

export interface TestimonialsSectionProps {
  enabled: boolean;
  reputation: ReputationConfig;
  testimonials: readonly Testimonial[];
}

export function TestimonialsSection({ enabled, reputation, testimonials }: TestimonialsSectionProps) {
  const showTestimonials = enabled && testimonials.length > 0;
  const showReviews = enabled && Boolean(reputation.reviewPlatformUrl);
  if (!showTestimonials && !showReviews) return null;

  return (
    <Section aria-labelledby="reviews-title" tone="muted">
      <Container>
        <p className="font-extrabold uppercase tracking-[0.12em] text-brand-primary">Customer feedback</p>
        <Heading className="mt-2" id="reviews-title">What customers share</Heading>
        {showTestimonials ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial) => (
              <figure className="m-0 rounded-card border border-border bg-surface p-6 shadow-card" key={`${testimonial.customerName}-${testimonial.quote}`}>
                {testimonial.isPlaceholder ? <Badge variant="accent">Placeholder — do not publish</Badge> : null}
                <blockquote className="m-0 mt-4 text-lg leading-8">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-5 font-bold">
                  {testimonial.customerName}{testimonial.customerLocation ? `, ${testimonial.customerLocation}` : ""}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
        {showReviews && reputation.reviewPlatformUrl ? (
          <div className="mt-8 rounded-card border border-border bg-surface p-6 shadow-card sm:p-8">
            {reputation.averageRating !== undefined && reputation.reviewCount !== undefined ? (
              <p className="font-extrabold">Verified rating: {reputation.averageRating.toFixed(1)} out of 5 from {reputation.reviewCount} review{reputation.reviewCount === 1 ? "" : "s"}</p>
            ) : (
              <p className="font-extrabold">Read verified feedback on the configured review platform.</p>
            )}
            <ButtonLink analyticsEvent="review_platform_click" className="mt-5" href={reputation.reviewPlatformUrl} target="_blank" rel="noopener noreferrer" variant="secondary">Visit review platform</ButtonLink>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
