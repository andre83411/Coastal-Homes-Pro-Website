import type { Metadata } from "next";

import { LegalDocument, PageIntro } from "@/components/sections";
import { businessConfig } from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Privacy Policy",
  businessConfig.legal.privacy.description,
  "/privacy",
  { noIndex: true },
);

export default function PrivacyPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]} content={businessConfig.legal.privacy} currentPath="/privacy" />
      <LegalDocument content={businessConfig.legal.privacy} />
    </main>
  );
}
