import type { Metadata } from "next";

import { ContactPage } from "@/app/contact/page";
import { businessConfig } from "@/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Request a Quote",
  businessConfig.pages.contact.description,
  "/request-a-quote",
);

export default function RequestAQuotePage() {
  return <ContactPage quoteMode />;
}
