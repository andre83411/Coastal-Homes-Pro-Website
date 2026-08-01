import {
  BenefitsSection,
  FaqSection,
  FeaturedServices,
  FinalCallToAction,
  Hero,
  ProcessSteps,
  ProjectPreview,
  ServiceAreaSection,
  TestimonialsSection,
  TrustBar,
} from "@/components/sections";
import { businessConfig } from "@/content";

export default function HomePage() {
  const featuredServices = businessConfig.featuredServiceSlugs
    .map((slug) => businessConfig.services.find((service) => service.slug === slug))
    .filter(
      (service): service is (typeof businessConfig.services)[number] =>
        Boolean(service?.enabled),
    );

  return (
    <main id="main-content" tabIndex={-1}>
      <Hero config={businessConfig} content={businessConfig.homepage.hero} />
      <TrustBar config={businessConfig} items={businessConfig.homepage.trustItems} />
      <FeaturedServices services={featuredServices} />
      <BenefitsSection benefits={businessConfig.homepage.benefits} />
      <ProcessSteps steps={businessConfig.homepage.processSteps} />
      <ProjectPreview enabled={businessConfig.features.showProjects} projects={businessConfig.projects} />
      <ServiceAreaSection areas={businessConfig.serviceAreas} enabled={businessConfig.features.showServiceAreas} />
      <TestimonialsSection
        enabled={businessConfig.features.showTestimonials}
        reputation={businessConfig.reputation}
        testimonials={businessConfig.testimonials}
      />
      <FaqSection faqs={businessConfig.faqs} />
      <FinalCallToAction config={businessConfig} content={businessConfig.homepage.finalCallToAction} />
    </main>
  );
}
