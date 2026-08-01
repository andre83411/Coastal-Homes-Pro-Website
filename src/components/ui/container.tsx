import type { HTMLAttributes } from "react";

import { cn } from "@/lib/class-names";

const widths = {
  narrow: "max-w-3xl",
  content: "max-w-5xl",
  wide: "max-w-7xl",
} as const;

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  width?: keyof typeof widths;
}

export function Container({
  className,
  width = "wide",
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-5 sm:px-7 lg:px-10", widths[width], className)}
      {...props}
    />
  );
}
