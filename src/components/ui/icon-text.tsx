import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/class-names";

export interface IconTextProps extends HTMLAttributes<HTMLDivElement> {
  icon: ReactNode;
  iconLabel?: string;
}

export function IconText({
  children,
  className,
  icon,
  iconLabel,
  ...props
}: IconTextProps) {
  return (
    <div className={cn("flex items-start gap-3", className)} {...props}>
      <span
        aria-hidden={iconLabel ? undefined : true}
        aria-label={iconLabel}
        className="mt-0.5 grid size-7 shrink-0 place-items-center text-brand-primary"
        role={iconLabel ? "img" : undefined}
      >
        {icon}
      </span>
      <div className="min-w-0 text-base leading-7 sm:text-lg">{children}</div>
    </div>
  );
}
