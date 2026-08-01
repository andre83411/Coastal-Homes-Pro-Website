import { Breadcrumbs } from "@/components/ui";
import type { BreadcrumbItem } from "@/components/ui";
import { businessConfig } from "@/content";
import { createBreadcrumbJsonLd } from "@/lib/structured-data";

import { JsonLd } from "./json-ld";

export interface StructuredBreadcrumbsProps {
  className?: string;
  currentPath: string;
  items: readonly BreadcrumbItem[];
}

export function StructuredBreadcrumbs({ className, currentPath, items }: StructuredBreadcrumbsProps) {
  return (
    <>
      <Breadcrumbs className={className} items={items} />
      <JsonLd
        data={
          businessConfig.contentStatus === "verified"
            ? createBreadcrumbJsonLd(items, businessConfig.seo.siteUrl, currentPath)
            : null
        }
      />
    </>
  );
}
