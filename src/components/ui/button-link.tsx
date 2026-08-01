import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/class-names";
import type { ConversionEventName } from "@/types/analytics";

const variants = {
  primary:
    "border-brand-primary bg-brand-primary text-white shadow-sm hover:border-brand-secondary hover:bg-brand-secondary",
  secondary:
    "border-brand-primary bg-surface text-brand-primary hover:bg-brand-primary hover:text-white",
  quiet:
    "border-transparent bg-transparent text-link underline decoration-2 underline-offset-4 hover:bg-muted-surface",
} as const;

const sizes = {
  default: "min-h-12 px-5 py-3 text-base",
  large: "min-h-14 px-6 py-3.5 text-lg",
} as const;

export interface ButtonLinkProps
  extends Omit<ComponentPropsWithoutRef<typeof Link>, "className"> {
  className?: string;
  analyticsEvent?: ConversionEventName;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

export function ButtonLink({
  analyticsEvent,
  className,
  variant = "primary",
  size = "default",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex w-fit items-center justify-center rounded-control border-2 font-bold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-focus focus-visible:ring-offset-2",
        variants[variant],
        sizes[size],
        className,
      )}
      data-analytics-event={analyticsEvent}
      {...props}
    />
  );
}
