import type { HTMLAttributes } from "react";

import { cn } from "@/lib/class-names";

const tones = {
  page: "coastal-page text-body",
  surface: "coastal-surface text-body",
  muted: "coastal-muted text-body",
  inverse: "bg-inverse-surface text-inverse",
} as const;

const spacing = {
  compact: "py-10 sm:py-12",
  default: "py-14 sm:py-18 lg:py-22",
  spacious: "py-18 sm:py-24 lg:py-28",
} as const;

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  tone?: keyof typeof tones;
  spacing?: keyof typeof spacing;
}

export function Section({
  className,
  tone = "page",
  spacing: sectionSpacing = "default",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(tones[tone], spacing[sectionSpacing], className)}
      {...props}
    />
  );
}
