import type { Metadata } from "next";

import { LegalDocument, PageIntro } from "@/components/sections";
import { businessConfig } from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Website Terms",
  businessConfig.legal.terms.description,
  "/terms",
  { noIndex: true },
);

export default function TermsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageIntro breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]} content={businessConfig.legal.terms} currentPath="/terms" />
      <LegalDocument content={businessConfig.legal.terms} />
    </main>
  );
}
