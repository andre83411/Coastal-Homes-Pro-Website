import type { HTMLAttributes } from "react";

import { cn } from "@/lib/class-names";

const tones = {
  page: "bg-page text-body",
  surface: "bg-surface text-body",
  muted: "bg-muted-surface text-body",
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
