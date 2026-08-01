import type { StructuredDataObject } from "@/lib/structured-data";
import { serializeStructuredData } from "@/lib/structured-data";

export interface JsonLdProps {
  data: StructuredDataObject | null;
}

export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;

  return <script type="application/ld+json">{serializeStructuredData(data)}</script>;
}
