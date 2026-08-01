import type { HTMLAttributes } from "react";

import { cn } from "@/lib/class-names";

const styles = {
  display:
    "text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl",
  h1: "text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl",
  h2: "text-3xl font-bold leading-tight tracking-tight sm:text-4xl",
  h3: "text-2xl font-bold leading-tight sm:text-3xl",
  h4: "text-xl font-bold leading-snug sm:text-2xl",
} as const;

type HeadingElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingElement;
  level?: keyof typeof styles;
}

export function Heading({
  as: Element = "h2",
  className,
  level = "h2",
  ...props
}: HeadingProps) {
  return (
    <Element
      className={cn("font-heading text-balance text-body", styles[level], className)}
      {...props}
    />
  );
}
