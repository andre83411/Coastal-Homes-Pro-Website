import { Container } from "@/components/ui";
import type { BusinessConfig } from "@/types/business";

export interface AnnouncementBarProps {
  config: BusinessConfig;
}

export function AnnouncementBar({ config }: AnnouncementBarProps) {
  if (!config.features.showAnnouncementBar || !config.announcement?.trim()) {
    return null;
  }

  return (
    <aside className="bg-brand-accent py-2.5 text-brand-secondary" aria-label="Announcement">
      <Container>
        <p className="mb-0 text-center text-base font-bold leading-6">
          {config.announcement}
        </p>
      </Container>
    </aside>
  );
}
