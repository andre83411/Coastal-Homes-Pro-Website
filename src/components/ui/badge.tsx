import type { HTMLAttributes } from "react";

import { cn } from "@/lib/class-names";

const variants = {
  brand: "border-brand-primary/25 bg-brand-primary/10 text-brand-primary",
  neutral: "border-border bg-muted-surface text-body",
  accent: "border-brand-accent/40 bg-brand-accent/15 text-body",
  inverse: "border-white/30 bg-white/10 text-white",
} as const;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof variants;
}

export function Badge({
  className,
  variant = "brand",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-8 items-center rounded-full border px-3 py-1 text-sm font-bold leading-5",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
