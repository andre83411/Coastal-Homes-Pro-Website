import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/class-names";

export type SkipLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export function SkipLink({
  children = "Skip to main content",
  className,
  href = "#main-content",
  ...props
}: SkipLinkProps) {
  return (
    <a
      className={cn(
        "fixed left-4 top-4 z-50 -translate-y-24 rounded-control bg-brand-primary px-5 py-3 font-bold text-white shadow-raised transition-transform focus:translate-y-0 focus:outline-none focus:ring-4 focus:ring-focus focus:ring-offset-2 motion-reduce:transition-none",
        className,
      )}
      href={href}
      {...props}
    >
      {children}
    </a>
  );
}
